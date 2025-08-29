import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Wo, WoDocument, Comment } from './schemas/wo.schema';
import { CreateWoDto } from './dto/create-wo.dto';
import { UpdateWoDto } from './dto/update-wo.dto';
import { AddCommentDto } from './dto/add-comment.dto';
import { AddExceptionDto } from './dto/add-exception.dto';


export interface PaginationQuery {
  page?: number;
  limit?: number;
  cluster?: string;
  reviewStatus?: string;
  analystName?: string;
  search?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

@Injectable()
export class WoService {
  constructor(@InjectModel(Wo.name) private woModel: Model<WoDocument>) {}

  async create(createWoDto: CreateWoDto): Promise<Wo> {
    const createdWo = new this.woModel(createWoDto);
    return createdWo.save();
  }

  async findAll(query: PaginationQuery): Promise<PaginatedResponse<Wo>> {
    const {
      page = 1,
      limit = 10,
      cluster,
      reviewStatus,
      analystName,
      search,
    } = query;

    const filter: any = {};

    // Apply filters
    if (cluster) filter.cluster = cluster;
    if (reviewStatus) filter.reviewStatus = reviewStatus;
    if (analystName) filter.analystName = { $regex: analystName, $options: 'i' };
    if (search) {
      filter.$or = [
        { wo: { $regex: search, $options: 'i' } },
        { microservice: { $regex: search, $options: 'i' } },
        { namespace: { $regex: search, $options: 'i' } },
        { analystName: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.woModel
        .find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      this.woModel.countDocuments(filter).exec(),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data,
      total,
      page,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    };
  }

  async findOne(id: string): Promise<Wo> {
    const wo = await this.woModel.findById(id).exec();
    if (!wo) {
      throw new NotFoundException(`WO with ID "${id}" not found`);
    }
    return wo;
  }

  async update(id: string, updateWoDto: UpdateWoDto): Promise<Wo> {
    const updatedWo = await this.woModel
      .findByIdAndUpdate(id, updateWoDto, { new: true })
      .exec();
    
    if (!updatedWo) {
      throw new NotFoundException(`WO with ID "${id}" not found`);
    }
    
    return updatedWo;
  }

  async remove(id: string): Promise<void> {
    const result = await this.woModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`WO with ID "${id}" not found`);
    }
  }

  async addComment(id: string, addCommentDto: AddCommentDto): Promise<Wo> {
    const comment: Comment = {
      ...addCommentDto,
      createdAt: new Date(),
    };

    const updatedWo = await this.woModel
      .findByIdAndUpdate(
        id,
        { $push: { comments: comment } },
        { new: true }
      )
      .exec();

    if (!updatedWo) {
      throw new NotFoundException(`WO with ID "${id}" not found`);
    }

    return updatedWo;
  }

  async getStats(): Promise<any> {
    const stats = await this.woModel.aggregate([
      {
        $group: {
          _id: '$reviewStatus',
          count: { $sum: 1 },
        },
      },
    ]);

    const total = await this.woModel.countDocuments();
    
    return {
      total,
      byStatus: stats,
    };
    
  }
  
  async addException(id: string, addExceptionDto: AddExceptionDto): Promise<Wo> {
    const wo = await this.woModel.findById(id).exec();
    if (!wo) {
      throw new NotFoundException(`WO with ID "${id}" not found`);
    }

    // Validar que la fecha de compromiso no sea menor a hoy
    const commitmentDate = new Date(addExceptionDto.commitmentDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (commitmentDate < today) {
      throw new BadRequestException('La fecha de compromiso no puede ser anterior a hoy');
    }

    const exception = {
      description: addExceptionDto.description,
      commitmentDate: commitmentDate,
      approvedBy: addExceptionDto.approvedBy,
      approvalDate: new Date(),
      microservice: wo.microservice,
      namespace: wo.namespace,
      analyst: wo.analystName,
      createdAt: new Date(),
    };

    const updatedWo = await this.woModel
      .findByIdAndUpdate(
        id,
        { 
          $set: { 
            exceptions: exception,
            reviewStatus: 'Terminado con excepciones'
          }
        },
        { new: true }
      )
      .exec();

    if (!updatedWo) {
      throw new NotFoundException(`WO with ID "${id}" not found`);
    }

    return updatedWo;
}

// Agregar nuevo método para actualización completa con excepción
async updateWithException(id: string, updateWoDto: UpdateWoDto, addExceptionDto: AddExceptionDto): Promise<Wo> {
    // Primero actualizar los datos de la WO
    const updatedWo = await this.update(id, updateWoDto);
    
    // Luego agregar la excepción
    return this.addException(id, addExceptionDto);
}
}
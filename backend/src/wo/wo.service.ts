import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, ILike } from 'typeorm';
import { Wo, Comment } from './entities/wo.entity';
import { CreateWoDto } from './dto/create-wo.dto';
import { UpdateWoDto } from './dto/update-wo.dto';
import { AddCommentDto } from './dto/add-comment.dto';
import { EditCommentDto } from './dto/edit-comment.dto';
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
  constructor(@InjectRepository(Wo) private woRepository: Repository<Wo>) {}

  async create(createWoDto: CreateWoDto): Promise<Wo> {
    // Ensure namespace is always lowercase
    const woData = {
      ...createWoDto,
      namespace: createWoDto.namespace.toLowerCase()
    };
    const wo = this.woRepository.create(woData);
    return this.woRepository.save(wo);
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

    const queryBuilder = this.woRepository.createQueryBuilder('wo');

    // Apply filters
    if (cluster) {
      queryBuilder.andWhere('wo.cluster = :cluster', { cluster });
    }
    if (reviewStatus) {
      queryBuilder.andWhere('wo.reviewStatus = :reviewStatus', { reviewStatus });
    }
    if (analystName) {
      queryBuilder.andWhere('wo.analystName ILIKE :analystName', { analystName: `%${analystName}%` });
    }
    if (search) {
      queryBuilder.andWhere(
        '(wo.wo ILIKE :search OR wo.microservice ILIKE :search OR wo.namespace ILIKE :search OR wo.analystName ILIKE :search OR wo.pullRequestId ILIKE :search)',
        { search: `%${search}%` }
      );
    }

    // Order by createdAt descending
    queryBuilder.orderBy('wo.createdAt', 'DESC');

    // Apply pagination
    const skip = (page - 1) * limit;
    queryBuilder.skip(skip).take(limit);

    const [data, total] = await queryBuilder.getManyAndCount();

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
    const wo = await this.woRepository.findOne({ where: { id: parseInt(id) } });
    if (!wo) {
      throw new NotFoundException(`WO with ID "${id}" not found`);
    }
    return wo;
  }

  async update(id: string, updateWoDto: UpdateWoDto): Promise<Wo> {
    // Ensure namespace is always lowercase if provided
    const woData = {
      ...updateWoDto,
      ...(updateWoDto.namespace && { namespace: updateWoDto.namespace.toLowerCase() })
    };
    
    const result = await this.woRepository.update(parseInt(id), woData);
    
    if (result.affected === 0) {
      throw new NotFoundException(`WO with ID "${id}" not found`);
    }
    
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    const result = await this.woRepository.delete(parseInt(id));
    if (result.affected === 0) {
      throw new NotFoundException(`WO with ID "${id}" not found`);
    }
  }

  async addComment(id: string, addCommentDto: AddCommentDto): Promise<Wo> {
    const wo = await this.findOne(id);
    
    const comment: Comment = {
      id: Date.now(), // Simple ID generation for JSON field
      ...addCommentDto,
      createdAt: new Date(),
    };

    const currentComments = wo.comments || [];
    currentComments.push(comment);

    await this.woRepository.update(parseInt(id), { comments: currentComments });
    return this.findOne(id);
  }

  async editComment(id: string, commentId: number, editCommentDto: EditCommentDto): Promise<Wo> {
    const wo = await this.findOne(id);
    
    const comments = wo.comments || [];
    const commentIndex = comments.findIndex(comment => comment.id === commentId);
    
    if (commentIndex === -1) {
      throw new NotFoundException(`Comment with ID "${commentId}" not found`);
    }

    // Update the comment text while preserving other properties
    comments[commentIndex] = {
      ...comments[commentIndex],
      text: editCommentDto.text,
    };

    await this.woRepository.update(parseInt(id), { comments });
    return this.findOne(id);
  }

  async getStats(): Promise<any> {
    const stats = await this.woRepository
      .createQueryBuilder('wo')
      .select('wo.reviewStatus', 'status')
      .addSelect('COUNT(*)', 'count')
      .groupBy('wo.reviewStatus')
      .getRawMany();

    const total = await this.woRepository.count();
    
    return {
      total,
      byStatus: stats.map(stat => ({ _id: stat.status, count: parseInt(stat.count) })),
    };
  }
  
  async addException(id: string, addExceptionDto: AddExceptionDto): Promise<Wo> {
    const wo = await this.findOne(id);

    // Validar que la fecha de compromiso no sea menor a hoy
    const commitmentDate = new Date(addExceptionDto.commitmentDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (commitmentDate < today) {
      throw new BadRequestException('La fecha de compromiso no puede ser anterior a hoy');
    }

    const exception = {
      id: Date.now(), // Simple ID generation for JSON field
      description: addExceptionDto.description,
      commitmentDate: commitmentDate,
      approvedBy: addExceptionDto.approvedBy,
      approvalDate: new Date(),
      microservice: wo.microservice,
      namespace: wo.namespace,
      analyst: wo.analystName,
      createdAt: new Date(),
    };

    await this.woRepository.update(parseInt(id), { 
      exceptions: exception,
      reviewStatus: 'Terminado con excepciones'
    });

    return this.findOne(id);
  }

  // Agregar nuevo método para actualización completa con excepción
  async updateWithException(id: string, updateWoDto: UpdateWoDto, addExceptionDto: AddExceptionDto): Promise<Wo> {
    // Primero actualizar los datos de la WO
    const updatedWo = await this.update(id, updateWoDto);
    
    // Luego agregar la excepción
    return this.addException(id, addExceptionDto);
  }
}
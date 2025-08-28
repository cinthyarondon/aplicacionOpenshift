import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Analyst, AnalystDocument } from './schemas/analyst.schema';

@Injectable()
export class AnalystService implements OnModuleInit {
  constructor(@InjectModel(Analyst.name) private analystModel: Model<AnalystDocument>) {}

  async onModuleInit() {
    await this.initializeDefaultAnalysts();
  }

  private async initializeDefaultAnalysts() {
    const count = await this.analystModel.countDocuments();
    
    if (count === 0) {
      const defaultAnalysts = [
        { name: 'Cesar Carreño', order: 1, active: true },
        { name: 'Cinthya Rondon', order: 2, active: true },
        { name: 'David Mejia', order: 3, active: true },
        { name: 'Jeferson Jimenez', order: 4, active: true },
        { name: 'Juan Manuel Diaz', order: 5, active: true },
        { name: 'Lina Ticora', order: 6, active: true },
        { name: 'Oscar Moya', order: 7, active: true },
        { name: 'Yuly Hernandez', order: 8, active: true }
      ];

      await this.analystModel.insertMany(defaultAnalysts);
      console.log('Analistas por defecto inicializados');
    }
  }

  async findAll(): Promise<Analyst[]> {
    return this.analystModel.find({ active: true }).sort({ order: 1 }).exec();
  }

  async findOne(id: string): Promise<Analyst> {
    return this.analystModel.findById(id).exec();
  }

  async create(analystData: Partial<Analyst>): Promise<Analyst> {
    const analyst = new this.analystModel(analystData);
    return analyst.save();
  }

  async update(id: string, analystData: Partial<Analyst>): Promise<Analyst> {
    return this.analystModel.findByIdAndUpdate(id, analystData, { new: true }).exec();
  }

  async remove(id: string): Promise<void> {
    await this.analystModel.findByIdAndUpdate(id, { active: false }).exec();
  }
}

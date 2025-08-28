import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Technology, TechnologyDocument } from './schemas/technology.schema';

@Injectable()
export class TechnologyService implements OnModuleInit {
  constructor(@InjectModel(Technology.name) private technologyModel: Model<TechnologyDocument>) {}

  async onModuleInit() {
    await this.initializeDefaultTechnologies();
  }

  private async initializeDefaultTechnologies() {
    const count = await this.technologyModel.countDocuments();
    
    if (count === 0) {
      const defaultTechnologies = [
        { name: 'NestJS', order: 1, active: true, description: 'Framework de Node.js progresivo' },
        { name: 'NodeJS', order: 2, active: true, description: 'Runtime de JavaScript' },
        { name: 'Spring Boot', order: 3, active: true, description: 'Framework de Java' }
      ];

      await this.technologyModel.insertMany(defaultTechnologies);
      console.log('Tecnologías por defecto inicializadas');
    }
  }

  async findAll(): Promise<Technology[]> {
    return this.technologyModel.find({ active: true }).sort({ order: 1 }).exec();
  }

  async findOne(id: string): Promise<Technology> {
    return this.technologyModel.findById(id).exec();
  }

  async create(technologyData: Partial<Technology>): Promise<Technology> {
    const technology = new this.technologyModel(technologyData);
    return technology.save();
  }

  async update(id: string, technologyData: Partial<Technology>): Promise<Technology> {
    return this.technologyModel.findByIdAndUpdate(id, technologyData, { new: true }).exec();
  }

  async remove(id: string): Promise<void> {
    await this.technologyModel.findByIdAndUpdate(id, { active: false }).exec();
  }
}
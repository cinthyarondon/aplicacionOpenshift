// backend/src/status/status.service.ts
import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Status, StatusDocument } from './schemas/status.schema';

@Injectable()
export class StatusService implements OnModuleInit {
  constructor(@InjectModel(Status.name) private statusModel: Model<StatusDocument>) {}

  async onModuleInit() {
    await this.initializeDefaultStatuses();
  }

  private async initializeDefaultStatuses() {
    const count = await this.statusModel.countDocuments();
    
    if (count === 0) {
      const defaultStatuses = [
        {
          name: 'Pendiente',
          color: '#856404',
          backgroundColor: '#fff3cd',
          order: 1,
          active: true,
          description: 'Work Order en espera de ser procesada'
        },
        {
          name: 'En curso',
          color: '#0c5460',
          backgroundColor: '#d1ecf1',
          order: 2,
          active: true,
          description: 'Work Order siendo procesada actualmente'
        },
        {
          name: 'Finalizado',
          color: '#155724',
          backgroundColor: '#d4edda',
          order: 3,
          active: true,
          description: 'Work Order completada exitosamente'
        },
        {
          name: 'Terminado con excepciones',
          color: '#721c24',
          backgroundColor: '#f8d7da',
          order: 4,
          active: true,
          description: 'Work Order completada pero con observaciones'
        },
        {
          name: 'Cancelado',
          color: '#721c24',
          backgroundColor: '#f8d7da',
          order: 5,
          active: true,
          description: 'Work Order cancelada'
        }
      ];

      await this.statusModel.insertMany(defaultStatuses);
      console.log('Estados por defecto inicializados');
    }
  }

  async findAll(): Promise<Status[]> {
    return this.statusModel.find({ active: true }).sort({ order: 1 }).exec();
  }

  async findOne(id: string): Promise<Status> {
    return this.statusModel.findById(id).exec();
  }

  async create(statusData: Partial<Status>): Promise<Status> {
    const status = new this.statusModel(statusData);
    return status.save();
  }

  async update(id: string, statusData: Partial<Status>): Promise<Status> {
    return this.statusModel.findByIdAndUpdate(id, statusData, { new: true }).exec();
  }

  async remove(id: string): Promise<void> {
    await this.statusModel.findByIdAndUpdate(id, { active: false }).exec();
  }
}
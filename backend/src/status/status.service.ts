// backend/src/status/status.service.ts
import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Status } from './entities/status.entity';

@Injectable()
export class StatusService implements OnModuleInit {
  constructor(@InjectRepository(Status) private statusRepository: Repository<Status>) {}

  async onModuleInit() {
    await this.initializeDefaultStatuses();
  }

  private async initializeDefaultStatuses() {
    const count = await this.statusRepository.count();
    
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
          color: '#a94442',
          backgroundColor: '#fbeee6',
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

      await this.statusRepository.save(defaultStatuses);
      console.log('Estados por defecto inicializados');
    }
  }

  async findAll(): Promise<Status[]> {
    return this.statusRepository.find({ 
      where: { active: true },
      order: { order: 'ASC' }
    });
  }

  async findOne(id: string): Promise<Status> {
    return this.statusRepository.findOne({ where: { id: parseInt(id) } });
  }

  async create(statusData: Partial<Status>): Promise<Status> {
    const status = this.statusRepository.create(statusData);
    return this.statusRepository.save(status);
  }

  async update(id: string, statusData: Partial<Status>): Promise<Status> {
    await this.statusRepository.update(parseInt(id), statusData);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.statusRepository.update(parseInt(id), { active: false });
  }
}
import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Analyst } from './entities/analyst.entity';

@Injectable()
export class AnalystService implements OnModuleInit {
  constructor(@InjectRepository(Analyst) private analystRepository: Repository<Analyst>) {}

  async onModuleInit() {
    await this.initializeDefaultAnalysts();
  }

  private async initializeDefaultAnalysts() {
    const count = await this.analystRepository.count();
    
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

      await this.analystRepository.save(defaultAnalysts);
      console.log('Analistas por defecto inicializados');
    }
  }

  async findAll(): Promise<Analyst[]> {
    return this.analystRepository.find({ 
      where: { active: true },
      order: { order: 'ASC' }
    });
  }

  async findOne(id: string): Promise<Analyst> {
    return this.analystRepository.findOne({ where: { id: parseInt(id) } });
  }

  async create(analystData: Partial<Analyst>): Promise<Analyst> {
    const analyst = this.analystRepository.create(analystData);
    return this.analystRepository.save(analyst);
  }

  async update(id: string, analystData: Partial<Analyst>): Promise<Analyst> {
    await this.analystRepository.update(parseInt(id), analystData);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.analystRepository.update(parseInt(id), { active: false });
  }
}

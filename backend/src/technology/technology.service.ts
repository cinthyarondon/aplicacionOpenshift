import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Technology } from './entities/technology.entity';

@Injectable()
export class TechnologyService implements OnModuleInit {
  constructor(@InjectRepository(Technology) private technologyRepository: Repository<Technology>) {}

  async onModuleInit() {
    await this.initializeDefaultTechnologies();
  }

  private async initializeDefaultTechnologies() {
    const count = await this.technologyRepository.count();
    
    if (count === 0) {
      const defaultTechnologies = [
        { name: 'NestJS', order: 1, active: true, description: 'Framework de Node.js progresivo' },
        { name: 'NodeJS', order: 2, active: true, description: 'Runtime de JavaScript' },
        { name: 'Spring Boot', order: 3, active: true, description: 'Framework de Java' }
      ];

      await this.technologyRepository.save(defaultTechnologies);
      console.log('Tecnologías por defecto inicializadas');
    }
  }

  async findAll(): Promise<Technology[]> {
    return this.technologyRepository.find({ 
      where: { active: true },
      order: { order: 'ASC' }
    });
  }

  async findOne(id: string): Promise<Technology> {
    return this.technologyRepository.findOne({ where: { id: parseInt(id) } });
  }

  async create(technologyData: Partial<Technology>): Promise<Technology> {
    const technology = this.technologyRepository.create(technologyData);
    return this.technologyRepository.save(technology);
  }

  async update(id: string, technologyData: Partial<Technology>): Promise<Technology> {
    await this.technologyRepository.update(parseInt(id), technologyData);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.technologyRepository.update(parseInt(id), { active: false });
  }
}
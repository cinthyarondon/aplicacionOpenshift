import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Approver } from './entities/approver.entity';

@Injectable()
export class ApproverService {
  constructor(
    @InjectRepository(Approver)
    private approverRepository: Repository<Approver>,
  ) {}

  async findAll(): Promise<Approver[]> {
    return this.approverRepository.find({
      where: { active: true },
      order: { name: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Approver> {
    const approver = await this.approverRepository.findOne({ where: { id } });
    if (!approver) {
      throw new NotFoundException(`Approver with ID "${id}" not found`);
    }
    return approver;
  }

  async create(name: string): Promise<Approver> {
    const approver = this.approverRepository.create({ name });
    return this.approverRepository.save(approver);
  }

  async update(id: number, name: string): Promise<Approver> {
    const result = await this.approverRepository.update(id, { name });
    if (result.affected === 0) {
      throw new NotFoundException(`Approver with ID "${id}" not found`);
    }
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.approverRepository.update(id, { active: false });
    if (result.affected === 0) {
      throw new NotFoundException(`Approver with ID "${id}" not found`);
    }
  }

  async initializeData(): Promise<void> {
    const count = await this.approverRepository.count();
    if (count === 0) {
      const approvers = [
        'Javier Ardila',
        'Jhon Faber Grisales', 
        'Carlos Triviño'
      ];

      for (const name of approvers) {
        await this.create(name);
      }
      console.log('✅ Approvers initialized with default data');
    }
  }
}
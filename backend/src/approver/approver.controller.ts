import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApproverService } from './approver.service';
import { Approver } from './entities/approver.entity';

@Controller('approvers')
export class ApproverController {
  constructor(private readonly approverService: ApproverService) {}

  @Get()
  findAll(): Promise<Approver[]> {
    return this.approverService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Approver> {
    return this.approverService.findOne(+id);
  }

  @Post()
  create(@Body('name') name: string): Promise<Approver> {
    return this.approverService.create(name);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body('name') name: string): Promise<Approver> {
    return this.approverService.update(+id, name);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.approverService.remove(+id);
  }
}
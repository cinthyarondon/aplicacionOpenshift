// backend/src/status/status.controller.ts
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { StatusService } from './status.service';
import { Status } from './entities/status.entity';

@Controller('status')
export class StatusController {
  constructor(private readonly statusService: StatusService) {}

  @Get()
  findAll(): Promise<Status[]> {
    return this.statusService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Status> {
    return this.statusService.findOne(id);
  }

  @Post()
  create(@Body() statusData: Partial<Status>): Promise<Status> {
    return this.statusService.create(statusData);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() statusData: Partial<Status>): Promise<Status> {
    return this.statusService.update(id, statusData);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.statusService.remove(id);
  }
}
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AnalystService } from './analyst.service';
import { Analyst } from './entities/analyst.entity';

@Controller('analysts')
export class AnalystController {
  constructor(private readonly analystService: AnalystService) {}

  @Get()
  findAll(): Promise<Analyst[]> {
    return this.analystService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Analyst> {
    return this.analystService.findOne(id);
  }

  @Post()
  create(@Body() analystData: Partial<Analyst>): Promise<Analyst> {
    return this.analystService.create(analystData);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() analystData: Partial<Analyst>): Promise<Analyst> {
    return this.analystService.update(id, analystData);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.analystService.remove(id);
  }
}

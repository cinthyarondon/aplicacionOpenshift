import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TechnologyService } from './technology.service';
import { Technology } from './entities/technology.entity';

@Controller('technologies')
export class TechnologyController {
  constructor(private readonly technologyService: TechnologyService) {}

  @Get()
  findAll(): Promise<Technology[]> {
    return this.technologyService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Technology> {
    return this.technologyService.findOne(id);
  }

  @Post()
  create(@Body() technologyData: Partial<Technology>): Promise<Technology> {
    return this.technologyService.create(technologyData);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() technologyData: Partial<Technology>): Promise<Technology> {
    return this.technologyService.update(id, technologyData);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.technologyService.remove(id);
  }
}
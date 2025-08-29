import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { WoService, PaginationQuery } from './wo.service';
import { CreateWoDto } from './dto/create-wo.dto';
import { UpdateWoDto } from './dto/update-wo.dto';
import { AddCommentDto } from './dto/add-comment.dto';
import { AddExceptionDto } from './dto/add-exception.dto';
import { UpdateWithExceptionDto } from './dto/update-with-exception.dto';


@Controller('wo')
export class WoController {
  constructor(private readonly woService: WoService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createWoDto: CreateWoDto) {
    return this.woService.create(createWoDto);
  }

  @Get()
  findAll(@Query() query: PaginationQuery) {
    return this.woService.findAll(query);
  }

  @Get('stats')
  getStats() {
    return this.woService.getStats();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.woService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateWoDto: UpdateWoDto) {
    return this.woService.update(id, updateWoDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.woService.remove(id);
  }

  @Post(':id/comments')
  @HttpCode(HttpStatus.CREATED)
  addComment(@Param('id') id: string, @Body() addCommentDto: AddCommentDto) {
    return this.woService.addComment(id, addCommentDto);
  }

  @Post(':id/exception')
  @HttpCode(HttpStatus.CREATED)
  addException(@Param('id') id: string, @Body() addExceptionDto: AddExceptionDto) {
    return this.woService.addException(id, addExceptionDto);
  }

  @Patch(':id/with-exception')
  updateWithException(@Param('id') id: string, @Body() updateWithExceptionDto: UpdateWithExceptionDto) {
    const { exceptionData, ...woData } = updateWithExceptionDto;
    if (exceptionData) {
      return this.woService.updateWithException(id, woData, exceptionData);
    } else {
      return this.woService.update(id, woData);
    }
  }
  
}
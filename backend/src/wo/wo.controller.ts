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
  Req,
} from '@nestjs/common';
import { WoService, PaginationQuery } from './wo.service';
import { CreateWoDto } from './dto/create-wo.dto';
import { UpdateWoDto } from './dto/update-wo.dto';
import { AddCommentDto } from './dto/add-comment.dto';
import { EditCommentDto } from './dto/edit-comment.dto';
import { AddExceptionDto } from './dto/add-exception.dto';
import { UpdateWithExceptionDto } from './dto/update-with-exception.dto';
import { AuditLogService } from '../audit-log/audit-log.service';
import { LogAction, LogEntity } from '../audit-log/entities/audit-log.entity';
import { AuthService } from '../auth/auth.service';


@Controller('wo')
export class WoController {
  constructor(
    private readonly woService: WoService,
    private readonly auditLogService: AuditLogService,
    private readonly authService: AuthService,
  ) {}

  private extractUserInfo(req: any) {
    return this.authService.extractUserFromRequest(req);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createWoDto: CreateWoDto, @Req() req: any) {
    const user = this.extractUserInfo(req);
    const result = await this.woService.create(createWoDto);
    
    await this.auditLogService.logAction(
      LogAction.CREATE,
      LogEntity.WO,
      result.id.toString(),
      user,
      `Created WO ${createWoDto.wo} for microservice ${createWoDto.microservice}`,
      null,
      createWoDto,
    );

    return result;
  }

  @Get()
  async findAll(@Query() query: PaginationQuery, @Req() req: any) {
    const user = this.extractUserInfo(req);
    const result = await this.woService.findAll(query);
    
    await this.auditLogService.logAction(
      LogAction.VIEW,
      LogEntity.WO,
      null,
      user,
      `Viewed WO list - page ${query.page || 1}, limit ${query.limit || 10}`,
      null,
      { page: query.page || 1, limit: query.limit || 10 },
    );
    
    return result;
  }

  @Get('stats')
  async getStats(@Req() req: any) {
    const user = this.extractUserInfo(req);
    const result = await this.woService.getStats();
    
    await this.auditLogService.logAction(
      LogAction.VIEW,
      LogEntity.SYSTEM,
      null,
      user,
      'Viewed WO statistics',
      null,
      null,
    );
    
    return result;
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: any) {
    const user = this.extractUserInfo(req);
    const result = await this.woService.findOne(id);
    
    await this.auditLogService.logAction(
      LogAction.VIEW,
      LogEntity.WO,
      id,
      user,
      `Viewed WO details`,
    );

    return result;
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateWoDto: UpdateWoDto, @Req() req: any) {
    const user = this.extractUserInfo(req);
    const oldWo = await this.woService.findOne(id);
    const result = await this.woService.update(id, updateWoDto);
    
    await this.auditLogService.logAction(
      LogAction.UPDATE,
      LogEntity.WO,
      id,
      user,
      `Updated WO ${oldWo.wo}`,
      oldWo,
      updateWoDto,
    );

    return result;
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string, @Req() req: any) {
    const user = this.extractUserInfo(req);
    const oldWo = await this.woService.findOne(id);
    const result = await this.woService.remove(id);
    
    await this.auditLogService.logAction(
      LogAction.DELETE,
      LogEntity.WO,
      id,
      user,
      `Deleted WO ${oldWo.wo}`,
      oldWo,
    );

    return result;
  }

  @Post(':id/comments')
  @HttpCode(HttpStatus.CREATED)
  async addComment(@Param('id') id: string, @Body() addCommentDto: AddCommentDto, @Req() req: any) {
    const user = this.extractUserInfo(req);
    const result = await this.woService.addComment(id, addCommentDto);
    
    await this.auditLogService.logAction(
      LogAction.COMMENT_ADD,
      LogEntity.WO,
      id,
      user,
      `Added comment by ${addCommentDto.author}`,
      null,
      addCommentDto,
    );

    return result;
  }

  @Patch(':id/comments/:commentId')
  async editComment(
    @Param('id') id: string, 
    @Param('commentId') commentId: string, 
    @Body() editCommentDto: EditCommentDto, 
    @Req() req: any
  ) {
    const user = this.extractUserInfo(req);
    const result = await this.woService.editComment(id, parseInt(commentId), editCommentDto);
    
    await this.auditLogService.logAction(
      LogAction.UPDATE,
      LogEntity.WO,
      id,
      user,
      `Edited comment ${commentId}`,
      null,
      editCommentDto,
    );

    return result;
  }

  @Post(':id/exception')
  @HttpCode(HttpStatus.CREATED)
  async addException(@Param('id') id: string, @Body() addExceptionDto: AddExceptionDto, @Req() req: any) {
    const user = this.extractUserInfo(req);
    const result = await this.woService.addException(id, addExceptionDto);
    
    await this.auditLogService.logAction(
      LogAction.EXCEPTION_ADD,
      LogEntity.WO,
      id,
      user,
      `Added exception: ${addExceptionDto.description.substring(0, 50)}...`,
      null,
      addExceptionDto,
    );

    return result;
  }

  @Patch(':id/with-exception')
  async updateWithException(@Param('id') id: string, @Body() updateWithExceptionDto: UpdateWithExceptionDto, @Req() req: any) {
    const user = this.extractUserInfo(req);
    const oldWo = await this.woService.findOne(id);
    const { exceptionData, ...woData } = updateWithExceptionDto;
    
    let result;
    if (exceptionData) {
      result = await this.woService.updateWithException(id, woData, exceptionData);
      await this.auditLogService.logAction(
        LogAction.UPDATE,
        LogEntity.WO,
        id,
        user,
        `Updated WO ${oldWo.wo} with exception`,
        oldWo,
        updateWithExceptionDto,
      );
    } else {
      result = await this.woService.update(id, woData);
      await this.auditLogService.logAction(
        LogAction.UPDATE,
        LogEntity.WO,
        id,
        user,
        `Updated WO ${oldWo.wo}`,
        oldWo,
        woData,
      );
    }
    
    return result;
  }
  
}
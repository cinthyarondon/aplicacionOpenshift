import { Controller, Get, Query, Param } from '@nestjs/common';
import { AuditLogService, AuditLogQuery } from './audit-log.service';
import { LogAction, LogEntity } from './entities/audit-log.entity';

@Controller('audit-logs')
export class AuditLogController {
  constructor(private readonly auditLogService: AuditLogService) {}

  @Get()
  async findAll(@Query() query: AuditLogQuery) {
    return this.auditLogService.findAll(query);
  }

  @Get('stats')
  async getStats() {
    return this.auditLogService.getStats();
  }

  @Get('entity/:entityType/:entityId')
  async findByEntity(
    @Param('entityType') entityType: LogEntity,
    @Param('entityId') entityId: string,
  ) {
    return this.auditLogService.findByEntity(entityType, entityId);
  }

  @Get('user/:userId')
  async findByUser(
    @Param('userId') userId: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.auditLogService.findByUser(userId, page, limit);
  }
}
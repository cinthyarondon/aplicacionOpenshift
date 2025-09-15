import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog, LogAction, LogEntity } from './entities/audit-log.entity';

export interface CreateAuditLogDto {
  action: LogAction;
  entityType: LogEntity;
  entityId?: string;
  userId?: string;
  userEmail?: string;
  userName?: string;
  userIp?: string;
  userAgent?: string;
  description?: string;
  oldValues?: any;
  newValues?: any;
  metadata?: any;
}

export interface AuditLogQuery {
  page?: number;
  limit?: number;
  action?: LogAction;
  entityType?: LogEntity;
  entityId?: string;
  userId?: string;
  userName?: string;
  startDate?: Date;
  endDate?: Date;
}

@Injectable()
export class AuditLogService {
  constructor(
    @InjectRepository(AuditLog)
    private auditLogRepository: Repository<AuditLog>,
  ) {}

  async create(createAuditLogDto: CreateAuditLogDto): Promise<AuditLog> {
    const auditLog = this.auditLogRepository.create(createAuditLogDto);
    return this.auditLogRepository.save(auditLog);
  }

  async findAll(query: AuditLogQuery) {
    const {
      page = 1,
      limit = 50,
      action,
      entityType,
      entityId,
      userId,
      userName,
      startDate,
      endDate,
    } = query;

    const queryBuilder = this.auditLogRepository
      .createQueryBuilder('audit_log')
      .orderBy('audit_log.createdAt', 'DESC');

    if (action) {
      queryBuilder.andWhere('audit_log.action = :action', { action });
    }

    if (entityType) {
      queryBuilder.andWhere('audit_log.entityType = :entityType', { entityType });
    }

    if (entityId) {
      queryBuilder.andWhere('audit_log.entityId = :entityId', { entityId });
    }

    if (userId) {
      queryBuilder.andWhere('audit_log.userId = :userId', { userId });
    }

    if (userName) {
      queryBuilder.andWhere('audit_log.userName ILIKE :userName', { 
        userName: `%${userName}%` 
      });
    }

    if (startDate) {
      queryBuilder.andWhere('audit_log.createdAt >= :startDate', { startDate });
    }

    if (endDate) {
      queryBuilder.andWhere('audit_log.createdAt <= :endDate', { endDate });
    }

    const total = await queryBuilder.getCount();
    
    const logs = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .getMany();

    return {
      data: logs,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findByEntity(entityType: LogEntity, entityId: string): Promise<AuditLog[]> {
    return this.auditLogRepository.find({
      where: { entityType, entityId },
      order: { createdAt: 'DESC' },
    });
  }

  async findByUser(userId: string, page = 1, limit = 50) {
    const [logs, total] = await this.auditLogRepository.findAndCount({
      where: { userId },
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      data: logs,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getStats() {
    const stats = await this.auditLogRepository
      .createQueryBuilder('audit_log')
      .select([
        'COUNT(*) as total',
        'COUNT(CASE WHEN action = \'CREATE\' THEN 1 END) as creates',
        'COUNT(CASE WHEN action = \'UPDATE\' THEN 1 END) as updates',
        'COUNT(CASE WHEN action = \'DELETE\' THEN 1 END) as deletes',
        'COUNT(CASE WHEN action = \'VIEW\' THEN 1 END) as views',
        'COUNT(DISTINCT "userId") as uniqueUsers',
      ])
      .getRawOne();

    const recentActivity = await this.auditLogRepository
      .createQueryBuilder('audit_log')
      .select([
        'DATE("createdAt") as date',
        'COUNT(*) as count',
      ])
      .where('"createdAt" >= :date', { 
        date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) 
      })
      .groupBy('DATE("createdAt")')
      .orderBy('date', 'DESC')
      .limit(30)
      .getRawMany();

    return {
      ...stats,
      recentActivity,
    };
  }

  async logAction(
    action: LogAction,
    entityType: LogEntity,
    entityId: string,
    user: any,
    description?: string,
    oldValues?: any,
    newValues?: any,
    metadata?: any,
  ): Promise<void> {
    await this.create({
      action,
      entityType,
      entityId,
      userId: user?.id || user?.userId || 'anonymous',
      userEmail: user?.email,
      userName: user?.name || user?.username || 'Anonymous User',
      userIp: user?.ip,
      userAgent: user?.userAgent,
      description,
      oldValues,
      newValues,
      metadata,
    });
  }
}
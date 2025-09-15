import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuditLogService, CreateAuditLogDto } from './audit-log.service';
import { LogAction, LogEntity } from './entities/audit-log.entity';

export interface AuditOptions {
  action: LogAction;
  entityType: LogEntity;
  description?: string;
  captureBody?: boolean;
  captureResponse?: boolean;
}

@Injectable()
export class AuditLogInterceptor implements NestInterceptor {
  constructor(private readonly auditLogService: AuditLogService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const auditOptions: AuditOptions = request.auditOptions;

    if (!auditOptions) {
      return next.handle();
    }

    const user = this.extractUserInfo(request);
    const entityId = request.params?.id || 'unknown';

    const auditData: CreateAuditLogDto = {
      action: auditOptions.action,
      entityType: auditOptions.entityType,
      entityId,
      userId: user.id,
      userEmail: user.email,
      userName: user.name,
      userIp: user.ip,
      userAgent: user.userAgent,
      description: auditOptions.description,
      oldValues: null,
      newValues: auditOptions.captureBody ? request.body : null,
      metadata: {
        method: request.method,
        url: request.url,
        params: request.params,
        query: request.query,
      },
    };

    return next.handle().pipe(
      tap((response) => {
        if (auditOptions.captureResponse && response) {
          auditData.metadata.response = response;
        }
        
        this.auditLogService.create(auditData).catch((error) => {
          console.error('Failed to create audit log:', error);
        });
      }),
    );
  }

  private extractUserInfo(request: any) {
    const forwarded = request.headers['x-forwarded-for'];
    const ip = forwarded ? forwarded.split(',')[0] : request.connection?.remoteAddress;

    return {
      id: request.user?.id || request.headers['x-user-id'] || 'anonymous',
      email: request.user?.email || request.headers['x-user-email'] || null,
      name: request.user?.name || request.headers['x-user-name'] || 'Anonymous User',
      ip,
      userAgent: request.headers['user-agent'],
    };
  }
}
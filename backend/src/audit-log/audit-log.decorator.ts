import { SetMetadata, UseInterceptors } from '@nestjs/common';
import { AuditLogInterceptor, AuditOptions } from './audit-log.interceptor';

export const AUDIT_OPTIONS_KEY = 'audit_options';

export const AuditLog = (options: AuditOptions) => {
  return (target: any, propertyName: string, descriptor: PropertyDescriptor) => {
    SetMetadata(AUDIT_OPTIONS_KEY, options)(target, propertyName, descriptor);
    UseInterceptors(AuditLogInterceptor)(target, propertyName, descriptor);
    
    const originalMethod = descriptor.value;
    descriptor.value = function (...args: any[]) {
      if (args[0] && typeof args[0] === 'object' && 'auditOptions' in args[0]) {
        args[0].auditOptions = options;
      } else if (this && this.request) {
        this.request.auditOptions = options;
      }
      return originalMethod.apply(this, args);
    };
  };
};
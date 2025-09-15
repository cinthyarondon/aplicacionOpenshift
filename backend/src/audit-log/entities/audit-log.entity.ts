import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export enum LogAction {
  CREATE = 'CREATE',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  VIEW = 'VIEW',
  LOGIN = 'LOGIN',
  LOGOUT = 'LOGOUT',
  EXPORT = 'EXPORT',
  COMMENT_ADD = 'COMMENT_ADD',
  EXCEPTION_ADD = 'EXCEPTION_ADD',
}

export enum LogEntity {
  WO = 'WO',
  ANALYST = 'ANALYST',
  TECHNOLOGY = 'TECHNOLOGY',
  STATUS = 'STATUS',
  COMMENT = 'COMMENT',
  EXCEPTION = 'EXCEPTION',
  USER = 'USER',
  SYSTEM = 'SYSTEM',
}

@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'enum',
    enum: LogAction,
  })
  action: LogAction;

  @Column({
    type: 'enum',
    enum: LogEntity,
  })
  entityType: LogEntity;

  @Column({ nullable: true })
  entityId: string;

  @Column({ nullable: true })
  userId: string;

  @Column({ nullable: true })
  userEmail: string;

  @Column({ nullable: true })
  userName: string;

  @Column({ nullable: true })
  userIp: string;

  @Column({ nullable: true })
  userAgent: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'json', nullable: true })
  oldValues: any;

  @Column({ type: 'json', nullable: true })
  newValues: any;

  @Column({ type: 'json', nullable: true })
  metadata: any;

  @CreateDateColumn()
  createdAt: Date;
}
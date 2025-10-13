import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum ClusterType {
  ARO = 'ARO',
  ON_PREMISE = 'On-Premise',
}

@Entity('comments')
export class Comment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text' })
  text: string;

  @Column()
  author: string;

  @CreateDateColumn()
  createdAt: Date;
}

@Entity('exceptions')
export class Exception {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'timestamp' })
  commitmentDate: Date;

  @Column()
  approvedBy: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  approvalDate: Date;

  @Column()
  microservice: string;

  @Column()
  namespace: string;

  @Column()
  analyst: string;

  @CreateDateColumn()
  createdAt: Date;
}

@Entity('work_orders')
export class Wo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: ClusterType })
  cluster: ClusterType;

  @Column({ unique: true })
  wo: string;

  @Column()
  microservice: string;

  @Column()
  namespace: string;

  @Column()
  technology: string;

  @Column()
  repositoryLink: string;

  @Column()
  pullRequestId: string;

  @Column({ type: 'json', default: '[]' })
  comments: Comment[];

  @Column()
  analystName: string;

  @Column()
  reviewStatus: string;

  @Column({ default: '' })
  change: string;

  @Column({ default: '' })
  requirement: string;

  @Column({ nullable: true })
  release: string;

  @Column({ type: 'json', nullable: true })
  exceptions: Exception;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
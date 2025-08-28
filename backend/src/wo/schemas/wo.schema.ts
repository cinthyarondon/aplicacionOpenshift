import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type WoDocument = Wo & Document;

export enum ClusterType {
  OPENSHIFT_ARO = 'OpenShift ARO',
  ON_PREMISE = 'On-Premise',
}

export enum ReviewStatus {
  EN_CURSO = 'En curso',
  PENDIENTE = 'Pendiente',
  FINALIZADO = 'Finalizado',
  CANCELADO = 'Cancelado',
}

@Schema({ _id: false })
export class Comment {
  @Prop({ required: true })
  text: string;

  @Prop({ required: true })
  author: string;

  @Prop({ default: Date.now })
  createdAt: Date;
}

const CommentSchema = SchemaFactory.createForClass(Comment);

@Schema({ timestamps: true })
export class Wo {
  @Prop({ required: true, enum: ClusterType })
  cluster: ClusterType;

  @Prop({ required: true, trim: true })
  wo: string;

  @Prop({ required: true, trim: true })
  microservice: string;

  @Prop({ required: true, trim: true })
  namespace: string;

  @Prop({ required: true, trim: true })
  repositoryLink: string;

  @Prop({ required: true, trim: true })
  pullRequestId: string;

  @Prop({ type: [CommentSchema], default: [] })
  comments: Comment[];

  @Prop({ required: true, trim: true })
  analystName: string;

  @Prop({ required: true, enum: ReviewStatus, default: ReviewStatus.PENDIENTE })
  reviewStatus: ReviewStatus;

  @Prop({ trim: true, default: '' })
  change: string;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const WoSchema = SchemaFactory.createForClass(Wo);
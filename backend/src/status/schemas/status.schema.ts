// backend/src/status/schemas/status.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type StatusDocument = Status & Document;

@Schema({ timestamps: true })
export class Status {
  @Prop({ required: true, unique: true, trim: true })
  name: string;

  @Prop({ required: true, trim: true })
  color: string; // Color hex para el frontend

  @Prop({ required: true, trim: true })
  backgroundColor: string; // Color de fondo hex

  @Prop({ default: true })
  active: boolean;

  @Prop({ required: true })
  order: number; // Para ordenar los estados

  @Prop({ trim: true })
  description?: string;
}

export const StatusSchema = SchemaFactory.createForClass(Status);

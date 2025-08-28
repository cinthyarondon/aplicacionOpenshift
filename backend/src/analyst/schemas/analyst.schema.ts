import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AnalystDocument = Analyst & Document;

@Schema({ timestamps: true })
export class Analyst {
  @Prop({ required: true, unique: true, trim: true })
  name: string;

  @Prop({ default: true })
  active: boolean;

  @Prop({ required: true })
  order: number;

  @Prop({ trim: true })
  email?: string;

  @Prop({ trim: true })
  department?: string;
}

export const AnalystSchema = SchemaFactory.createForClass(Analyst);

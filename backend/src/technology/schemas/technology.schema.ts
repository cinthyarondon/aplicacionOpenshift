import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TechnologyDocument = Technology & Document;

@Schema({ timestamps: true })
export class Technology {
  @Prop({ required: true, unique: true, trim: true })
  name: string;

  @Prop({ default: true })
  active: boolean;

  @Prop({ required: true })
  order: number;

  @Prop({ trim: true })
  description?: string;
}

export const TechnologySchema = SchemaFactory.createForClass(Technology);
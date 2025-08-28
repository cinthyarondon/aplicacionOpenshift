import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AnalystService } from './analyst.service';
import { AnalystController } from './analyst.controller';
import { Analyst, AnalystSchema } from './schemas/analyst.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Analyst.name, schema: AnalystSchema }])],
  controllers: [AnalystController],
  providers: [AnalystService],
  exports: [AnalystService],
})
export class AnalystModule {}

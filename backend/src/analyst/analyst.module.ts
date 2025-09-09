import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalystService } from './analyst.service';
import { AnalystController } from './analyst.controller';
import { Analyst } from './entities/analyst.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Analyst])],
  controllers: [AnalystController],
  providers: [AnalystService],
  exports: [AnalystService],
})
export class AnalystModule {}

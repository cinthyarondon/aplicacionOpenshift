import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TechnologyService } from './technology.service';
import { TechnologyController } from './technology.controller';
import { Technology, TechnologySchema } from './schemas/technology.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Technology.name, schema: TechnologySchema }])],
  controllers: [TechnologyController],
  providers: [TechnologyService],
  exports: [TechnologyService],
})
export class TechnologyModule {}
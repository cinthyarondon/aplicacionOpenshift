import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { WoService } from './wo.service';
import { WoController } from './wo.controller';
import { Wo, WoSchema } from './schemas/wo.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Wo.name, schema: WoSchema }])],
  controllers: [WoController],
  providers: [WoService],
})
export class WoModule {}
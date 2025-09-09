import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WoService } from './wo.service';
import { WoController } from './wo.controller';
import { Wo } from './entities/wo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Wo])],
  controllers: [WoController],
  providers: [WoService],
})
export class WoModule {}
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WoService } from './wo.service';
import { WoController } from './wo.controller';
import { Wo } from './entities/wo.entity';
import { AuditLogModule } from '../audit-log/audit-log.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Wo]),
    AuditLogModule,
    AuthModule,
  ],
  controllers: [WoController],
  providers: [WoService],
})
export class WoModule {}
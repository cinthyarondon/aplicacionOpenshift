import { Module, Controller, Get } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { WoModule } from './wo/wo.module';
import { StatusModule } from './status/status.module';
import { AnalystModule } from './analyst/analyst.module';
import { TechnologyModule } from './technology/technology.module';
import { ApproverModule } from './approver/approver.module';
import { AuditLogModule } from './audit-log/audit-log.module';
import { AuthModule } from './auth/auth.module';
import databaseConfig from './database/database.config';

@Controller()
export class HealthController {
  @Get()
  health() {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }

  @Get('health')
  healthCheck() {
    return { status: 'ok', service: 'wo-tracker-backend' };
  }
}

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig],
    }),
    DatabaseModule,
    WoModule,
    StatusModule,
    AnalystModule,
    TechnologyModule,
    ApproverModule,
    AuditLogModule,
    AuthModule,
  ],
  controllers: [HealthController],
  providers: [],
})
export class AppModule {}
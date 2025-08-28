import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { WoModule } from './wo/wo.module';
import { StatusModule } from './status/status.module';
import { AnalystModule } from './analyst/analyst.module';
import { TechnologyModule } from './technology/technology.module';
import databaseConfig from './database/database.config';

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
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
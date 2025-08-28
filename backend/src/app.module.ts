import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { WoModule } from './wo/wo.module';
import { StatusModule } from './status/status.module';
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
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApproverService } from './approver.service';
import { ApproverController } from './approver.controller';
import { Approver } from './entities/approver.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Approver])],
  controllers: [ApproverController],
  providers: [ApproverService],
  exports: [ApproverService],
})
export class ApproverModule {}
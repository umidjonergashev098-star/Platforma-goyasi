import { Module } from '@nestjs/common';
import { BusinessAdminController } from './business-admin.controller';
import { BusinessAdminService } from './business-admin.service';

@Module({
  controllers: [BusinessAdminController],
  providers: [BusinessAdminService],
})
export class BusinessAdminModule {}

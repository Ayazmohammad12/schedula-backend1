import { Module } from '@nestjs/common';
import { DoctorProfileService } from './doctor-profile.service';
import { DoctorProfileController } from './doctor-profile.controller';

@Module({
  providers: [DoctorProfileService],
  controllers: [DoctorProfileController]
})
export class DoctorProfileModule {}

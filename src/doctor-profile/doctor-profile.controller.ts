import { Controller, Post, Body } from '@nestjs/common';
import { DoctorProfileService } from './doctor-profile.service';

@Controller('doctor-profile')
export class DoctorProfileController {

  constructor(private readonly doctorProfileService: DoctorProfileService) {}

  @Post()
  createProfile(@Body() body) {
    return this.doctorProfileService.createProfile(body);
  }

}
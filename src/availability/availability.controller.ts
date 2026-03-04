import { Controller, Post, Body, Req, UseGuards } from '@nestjs/common';
import { AvailabilityService } from './availability.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';

@Controller('availability')
export class AvailabilityController {

  constructor(private readonly availabilityService: AvailabilityService) {}

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Post()
  create(@Body() body: any, @Req() req) {

    const doctorId = req.user.userId;

    return this.availabilityService.createAvailability({
      ...body,
      doctorId
    });

  }

}
import { Injectable } from '@nestjs/common';

@Injectable()
export class AvailabilityService {

  createAvailability(body: any) {
    return {
      message: 'Availability created',
      data: body
    };
  }

}
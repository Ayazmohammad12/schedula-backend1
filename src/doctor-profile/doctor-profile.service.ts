import { Injectable } from '@nestjs/common';

@Injectable()
export class DoctorProfileService {

  createProfile(data){
    return {
      message: "Doctor profile created",
      data
    }
  }

}

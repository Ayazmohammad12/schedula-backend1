import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { DoctorProfileModule } from './doctor-profile/doctor-profile.module';
import { AvailabilityService } from './availability/availability.service';
import { AvailabilityController } from './availability/availability.controller';
import { AvailabilityModule } from './availability/availability.module';
import { EmailModule } from './email/email.module';

@Module({
  imports: [AuthModule, PrismaModule, DoctorProfileModule, AvailabilityModule, EmailModule],
  controllers: [AppController, AvailabilityController],
  providers: [AppService, AvailabilityService],
})
export class AppModule {}

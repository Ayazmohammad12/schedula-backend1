import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UseGuards, Get, Request,Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';



@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  signup(@Body() body: { email: string; password: string }) {
    return this.authService.signup(body.email, body.password);
  }

  @Post('signin')
  signin(@Body() body: { email: string; password: string }) {
    return this.authService.signin(body.email, body.password);
  }
  @Post('onboard/patient')
onboardPatient(@Body() body: { userId: number }) {
  return this.authService.onboardPatient(body.userId);
}

@Post('onboard/doctor')
onboardDoctor(
  @Body() body: { userId: number; specialization: string },
) {
  return this.authService.onboardDoctor(
    body.userId,
    body.specialization,
  );
}

@UseGuards(AuthGuard('jwt'))
@Get('profile')
getProfile(@Request() req) {
  return req.user;
}
@Get('google')
@UseGuards(AuthGuard('google'))
async googleAuth() {}

@Get('google/callback')
@UseGuards(AuthGuard('google'))
async googleAuthRedirect(@Req() req) {
  return req.user;
}
}

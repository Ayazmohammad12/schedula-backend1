import { Controller, Post, Body } from '@nestjs/common';
import { EmailService } from './email.service';

@Controller('email')
export class EmailController {

  constructor(private readonly emailService: EmailService) {}

  @Post('send')
  sendEmail(@Body() body: any) {
    return this.emailService.sendEmail(
      body.email,
      body.subject,
      body.message
    );
  }

}
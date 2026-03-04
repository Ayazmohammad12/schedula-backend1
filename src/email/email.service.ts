import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {

  async sendEmail(email: string, subject: string, message: string) {

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'ayazmohammad8270@gmail.com',
        pass: 'wagikiysqgxeqjxz'
      }
    });

    await transporter.sendMail({
      from: 'Schedula App',
      to: email,
      subject: subject,
      text: message
    });

    return { message: 'Email sent successfully' };
  }

}
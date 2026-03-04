import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private prisma: PrismaService,
  ) {}

  async signup(email: string, password: string) {
  const hash = await bcrypt.hash(password, 10);

  return this.prisma.user.create({
    data: {
      email,
      password: hash
    },
    select: {
      id: true,
      email: true,
      role: true
    }
  });
}

 async signin(email: string, password: string) {
  const user = await this.prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new UnauthorizedException('Invalid email');
  }

  // 👇 ADD THIS CHECK
  if (!user.password) {
    throw new UnauthorizedException('Password not set. Use Google login.');
  }

  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    throw new UnauthorizedException('Invalid password');
  }

  const accessToken = this.jwtService.sign({
  userId: user.id,
  email: user.email,
  role: user.role
});

  const refreshToken = this.jwtService.sign(
    { userId: user.id },
    { expiresIn: '7d' },
  );

  await this.prisma.user.update({
    where: { id: user.id },
    data: { refreshToken },
  });

  return { accessToken, refreshToken };
}
async onboardPatient(userId: number) {
  const user = await this.prisma.user.update({
    where: { id: userId },
    data: { role: 'PATIENT' }
  });

  return {
    id: user.id,
    email: user.email,
    role: user.role
  };
}
async onboardDoctor(userId: number, specialization: string) {
  const user = await this.prisma.user.update({
    where: { id: userId },
    data: {
      role: 'DOCTOR',
      specialization: specialization
    }
  });

  return {
    id: user.id,
    email: user.email,
    role: user.role,
    specialization: user.specialization
  };
}
}
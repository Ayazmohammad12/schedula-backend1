import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common';

@Injectable()
export class RolesGuard implements CanActivate {

  canActivate(context: ExecutionContext): boolean {

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (user.role !== 'DOCTOR') {
      throw new ForbiddenException('Only doctors can access this route');
    }

    return true;
  }
}
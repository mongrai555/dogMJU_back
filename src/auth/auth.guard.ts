import { Injectable, CanActivate, ExecutionContext, UnauthorizedException, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthService } from './auth.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly authService: AuthService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      throw new UnauthorizedException('No authorization header found');
    }

    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      throw new UnauthorizedException('Authorization header must be Bearer <token>');
    }

    const token = parts[1];
    const payload = this.authService.verifyToken(token);
    request.user = payload; // Attach user payload containing { userId, username, role }

    // Check optional roles metadata
    const roles = this.reflector.get<string[]>('roles', context.getHandler());
    if (roles && roles.length > 0) {
      if (!roles.includes(payload.role)) {
        throw new ForbiddenException(`Requires role: ${roles.join(' or ')}`);
      }
    }

    return true;
  }
}

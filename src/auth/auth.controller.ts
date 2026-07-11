import { Controller, Post, Get, Delete, Body, UseGuards, Req, Param } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from './auth.guard';
import { Roles } from './roles.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() loginDto: any) {
    return this.authService.login(loginDto);
  }

  @Post('register')
  @UseGuards(AuthGuard)
  @Roles('admin')
  async register(@Body() registerDto: any, @Req() req: any) {
    return this.authService.register(registerDto, req.user.role);
  }

  @Get('users')
  @UseGuards(AuthGuard)
  @Roles('admin')
  async findAll(@Req() req: any) {
    return this.authService.findAll(req.user.role);
  }

  @Delete('users/:id')
  @UseGuards(AuthGuard)
  @Roles('admin')
  async delete(@Param('id') id: string, @Req() req: any) {
    return this.authService.delete(id, req.user.userId, req.user.role);
  }
}

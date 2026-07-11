import { Controller, Get, Put, Body, UseGuards } from '@nestjs/common';
import { AboutService } from './about.service';
import { AuthGuard } from '../auth/auth.guard';

@Controller('about')
export class AboutController {
  constructor(private readonly aboutService: AboutService) {}

  @Get()
  async getAbout() {
    return this.aboutService.getAbout();
  }

  @Put()
  @UseGuards(AuthGuard)
  async updateAbout(@Body() updateAboutDto: any) {
    return this.aboutService.updateAbout(updateAboutDto);
  }
}

import { Controller, Get, Post, Put, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { DogService } from './dog.service';
import { AuthGuard } from '../auth/auth.guard';

@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}

  @Get()
  async findAll(@Query() query: any) {
    return this.dogService.findAll(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.dogService.findOne(id);
  }

  @Post()
  @UseGuards(AuthGuard)
  async create(@Body() createDogDto: any) {
    return this.dogService.create(createDogDto);
  }

  @Put(':id')
  @UseGuards(AuthGuard)
  async update(@Param('id') id: string, @Body() updateDogDto: any) {
    return this.dogService.update(id, updateDogDto);
  }

  @Patch(':id/visibility')
  @UseGuards(AuthGuard)
  async toggleVisibility(@Param('id') id: string) {
    return this.dogService.toggleVisibility(id);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  async delete(@Param('id') id: string) {
    return this.dogService.delete(id);
  }
}

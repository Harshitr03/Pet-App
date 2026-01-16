import { Controller, Post, Body, Get, UseGuards, Request, Query, Put, Delete, Param } from '@nestjs/common';
import { PetsService } from './pets.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';
import { UsersService } from '../users/users.service';
import { WeatherService } from '../weather/weather.service';
import { CreatePetDto } from './dto/create-pet.dto';
import { LifestyleDto } from './dto/lifestyle.dto';

@Controller('pets')
export class PetsController {
  constructor(
    private readonly petsService: PetsService,
    private readonly usersService: UsersService,
    private readonly weatherService: WeatherService
  ) { }

  @UseGuards(JwtAuthGuard)
  @Post('recommendation')
  async getRecs(@Request() req: any, @Body() lifestyleData: LifestyleDto) {
    await this.usersService.updateQuiz(req.user.email, lifestyleData);
    return this.petsService.getRecommendations(lifestyleData);
  }

  @Get('weather')
  async getWeather(@Query('location') location: string) {
    if (!location) {
      return { error: 'Location parameter is required' };
    }
    return this.weatherService.getWeatherByLocation(location);
  }

  // Admin endpoints
  @UseGuards(JwtAuthGuard, AdminGuard)
  @Post('create')
  async createPet(@Body() petData: CreatePetDto) {
    return this.petsService.create(petData);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Get('all')
  async getAllPets() {
    return this.petsService.findAll();
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Put(':id')
  async updatePet(@Param('id') id: string, @Body() petData: any) {
    return this.petsService.update(id, petData);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Delete(':id')
  async deletePet(@Param('id') id: string) {
    return this.petsService.delete(id);
  }

  // Pet Store endpoints
  @UseGuards(JwtAuthGuard, AdminGuard)
  @Post('stores')
  async createPetStore(@Body() storeData: any) {
    return this.petsService.createStore(storeData);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Get('stores')
  async getAllStores() {
    return this.petsService.findAllStores();
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Put('stores/:id')
  async updateStore(@Param('id') id: string, @Body() storeData: any) {
    return this.petsService.updateStore(id, storeData);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Delete('stores/:id')
  async deleteStore(@Param('id') id: string) {
    return this.petsService.deleteStore(id);
  }
}
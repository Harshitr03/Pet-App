import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PetsService } from './pets.service';
import { PetsController } from './pets.controller';
import { Pet, PetSchema } from './schemas/pets.schema';
import { PetStore, PetStoreSchema } from './schemas/pet-store.schema';
import { UsersModule } from 'src/users/users.module';
import { WeatherModule } from 'src/weather/weather.module';
import { AdminGuard } from 'src/auth/guards/admin.guard';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Pet.name, schema: PetSchema },
      { name: PetStore.name, schema: PetStoreSchema }
    ]),
    UsersModule,
    WeatherModule
  ],
  providers: [PetsService, AdminGuard],
  controllers: [PetsController],
  exports: [PetsService]
})
export class PetsModule { }

import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Pet } from './schemas/pets.schema';
import { PetStore } from './schemas/pet-store.schema';
import { WeatherService } from '../weather/weather.service';

@Injectable()
export class PetsService {
  constructor(
    @InjectModel(Pet.name) private petModel: Model<Pet>,
    @InjectModel(PetStore.name) private petStoreModel: Model<PetStore>,
    private weatherService: WeatherService
  ) { }

  async create(petData: any): Promise<Pet> {
    const newPet = new this.petModel(petData);
    return newPet.save();
  }

  async findAll(): Promise<Pet[]> {
    return this.petModel.find().populate('petStore').exec();
  }

  async update(id: string, petData: any): Promise<Pet | null> {
    return this.petModel.findByIdAndUpdate(id, petData, { new: true }).exec();
  }

  async delete(id: string): Promise<any> {
    return this.petModel.findByIdAndDelete(id).exec();
  }

  // Pet Store methods
  async createStore(storeData: any): Promise<PetStore> {
    const newStore = new this.petStoreModel(storeData);
    return newStore.save();
  }

  async findAllStores(): Promise<PetStore[]> {
    return this.petStoreModel.find().exec();
  }

  async updateStore(id: string, storeData: any): Promise<PetStore | null> {
    return this.petStoreModel.findByIdAndUpdate(id, storeData, { new: true }).exec();
  }

  async deleteStore(id: string): Promise<any> {
    return this.petStoreModel.findByIdAndDelete(id).exec();
  }

  async getRecommendations(userPrefs: any): Promise<Pet[]> {
    const { homeSize, activityLevel, freeTime, location } = userPrefs;

    // Get weather data for the user's location
    let weatherData = {
      temperature: 62,
      humidity: 75,
      condition: 'rainy',
      location: 'Seattle',
    };
    let currentClimate = 'moderate';

    if (location) {
      try {
        weatherData = await this.weatherService.getWeatherByLocation(location);
        currentClimate = this.weatherService.getClimateCategory(weatherData.temperature);
        console.log(`Weather in ${location}: ${weatherData.temperature}°F, ${weatherData.condition}`);
      } catch (error) {
        console.error('Failed to fetch weather, using default climate');
      }
    }

    const timeScore = freeTime === 'high' ? 3 : freeTime === 'medium' ? 2 : 1;

    // Build query with weather considerations
    const baseQuery: any = {
      spaceRequired: { $lte: homeSize },
      energyLevel: {
        $gte: Math.max(1, activityLevel - 1),
        $lte: Math.min(10, activityLevel + 1)
      },
      maintenanceLevel: { $lte: timeScore }
    };

    // Add weather-based filtering if we have weather data
    if (weatherData) {
      baseQuery.$or = [
        { climatePreference: 'any' },
        { climatePreference: currentClimate },
        {
          minTemperatureTolerance: { $lte: weatherData.temperature },
          maxTemperatureTolerance: { $gte: weatherData.temperature }
        }
      ];

      // Filter out pets that don't tolerate high humidity if it's humid
      if (weatherData.humidity > 70) {
        baseQuery.humidityTolerant = true;
      }
    }

    // First try exact matches
    let candidates = await this.petModel.find(baseQuery).populate('petStore').limit(10);

    // If no exact matches, broaden the search
    if (candidates.length === 0) {
      const broadQuery = {
        spaceRequired: { $lte: homeSize + 500 },
        energyLevel: {
          $gte: Math.max(1, activityLevel - 3),
          $lte: Math.min(10, activityLevel + 3)
        },
        maintenanceLevel: { $lte: timeScore + 1 }
      };

      candidates = await this.petModel.find(broadQuery).populate('petStore').limit(10);
    }

    console.log(`Found ${candidates.length} pet recommendations for ${location || 'unknown location'}`);
    return candidates;
  }
}

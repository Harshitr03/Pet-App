import { Injectable, HttpException, HttpStatus } from '@nestjs/common';

export interface WeatherData {
    temperature: number; // Fahrenheit
    humidity: number; // Percentage
    condition: string; // 'sunny', 'rainy', 'cloudy', etc.
    location: string;
}

@Injectable()
export class WeatherService {
    private readonly API_KEY = process.env.WEATHER_API_KEY || '';
    private readonly BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

    async getWeatherByLocation(location: string): Promise<WeatherData> {
        if (!this.API_KEY) {
            // Return mock data if no API key is configured
            return this.getMockWeather(location);
        }

        try {
            const response = await fetch(
                `${this.BASE_URL}?q=${encodeURIComponent(location)}&appid=${this.API_KEY}&units=imperial`
            );

            if (!response.ok) {
                throw new HttpException(
                    'Failed to fetch weather data',
                    HttpStatus.BAD_REQUEST
                );
            }

            const data = await response.json();

            return {
                temperature: Math.round(data.main.temp),
                humidity: data.main.humidity,
                condition: data.weather[0].main.toLowerCase(),
                location: data.name,
            };
        } catch (error) {
            console.error('Weather API error:', error);
            // Fallback to mock data
            return this.getMockWeather(location);
        }
    }

    private getMockWeather(location: string): WeatherData {
        // Comprehensive mock data including major Indian cities
        const mockData: { [key: string]: WeatherData } = {
            // Indian Cities - North India
            'delhi': { temperature: 95, humidity: 60, condition: 'sunny', location: 'Delhi' },
            'new delhi': { temperature: 95, humidity: 60, condition: 'sunny', location: 'New Delhi' },
            'jaipur': { temperature: 98, humidity: 45, condition: 'sunny', location: 'Jaipur' },
            'chandigarh': { temperature: 92, humidity: 55, condition: 'clear', location: 'Chandigarh' },
            'lucknow': { temperature: 94, humidity: 65, condition: 'sunny', location: 'Lucknow' },
            'amritsar': { temperature: 90, humidity: 50, condition: 'clear', location: 'Amritsar' },

            // Indian Cities - South India
            'mumbai': { temperature: 88, humidity: 85, condition: 'humid', location: 'Mumbai' },
            'bangalore': { temperature: 82, humidity: 70, condition: 'pleasant', location: 'Bangalore' },
            'bengaluru': { temperature: 82, humidity: 70, condition: 'pleasant', location: 'Bengaluru' },
            'chennai': { temperature: 92, humidity: 80, condition: 'hot', location: 'Chennai' },
            'hyderabad': { temperature: 90, humidity: 65, condition: 'sunny', location: 'Hyderabad' },
            'kochi': { temperature: 86, humidity: 85, condition: 'humid', location: 'Kochi' },
            'cochin': { temperature: 86, humidity: 85, condition: 'humid', location: 'Cochin' },
            'thiruvananthapuram': { temperature: 88, humidity: 80, condition: 'tropical', location: 'Thiruvananthapuram' },
            'trivandrum': { temperature: 88, humidity: 80, condition: 'tropical', location: 'Trivandrum' },

            // Indian Cities - East India
            'kolkata': { temperature: 90, humidity: 80, condition: 'humid', location: 'Kolkata' },
            'calcutta': { temperature: 90, humidity: 80, condition: 'humid', location: 'Calcutta' },
            'bhubaneswar': { temperature: 92, humidity: 75, condition: 'hot', location: 'Bhubaneswar' },
            'patna': { temperature: 95, humidity: 70, condition: 'hot', location: 'Patna' },
            'guwahati': { temperature: 85, humidity: 85, condition: 'rainy', location: 'Guwahati' },

            // Indian Cities - West India
            'pune': { temperature: 85, humidity: 60, condition: 'pleasant', location: 'Pune' },
            'ahmedabad': { temperature: 96, humidity: 50, condition: 'hot', location: 'Ahmedabad' },
            'surat': { temperature: 90, humidity: 70, condition: 'humid', location: 'Surat' },
            'nagpur': { temperature: 94, humidity: 55, condition: 'hot', location: 'Nagpur' },
            'indore': { temperature: 92, humidity: 50, condition: 'sunny', location: 'Indore' },
            'goa': { temperature: 88, humidity: 80, condition: 'tropical', location: 'Goa' },

            // Indian Cities - Central India
            'bhopal': { temperature: 93, humidity: 55, condition: 'sunny', location: 'Bhopal' },
            'raipur': { temperature: 94, humidity: 60, condition: 'hot', location: 'Raipur' },

            // Indian Cities - Hill Stations (Cooler)
            'shimla': { temperature: 68, humidity: 60, condition: 'pleasant', location: 'Shimla' },
            'manali': { temperature: 65, humidity: 55, condition: 'cool', location: 'Manali' },
            'darjeeling': { temperature: 62, humidity: 70, condition: 'cool', location: 'Darjeeling' },
            'ooty': { temperature: 70, humidity: 65, condition: 'pleasant', location: 'Ooty' },
            'munnar': { temperature: 72, humidity: 70, condition: 'cool', location: 'Munnar' },

            // US Cities
            'new york': { temperature: 68, humidity: 65, condition: 'cloudy', location: 'New York' },
            'los angeles': { temperature: 75, humidity: 55, condition: 'sunny', location: 'Los Angeles' },
            'miami': { temperature: 85, humidity: 80, condition: 'sunny', location: 'Miami' },
            'chicago': { temperature: 65, humidity: 70, condition: 'windy', location: 'Chicago' },
            'seattle': { temperature: 62, humidity: 75, condition: 'rainy', location: 'Seattle' },

            // Default
            default: { temperature: 85, humidity: 65, condition: 'clear', location: location },
        };

        const key = location.toLowerCase().trim();
        return mockData[key] || mockData.default;
    }

    getClimateCategory(temperature: number): string {
        if (temperature < 50) return 'cold';
        if (temperature > 80) return 'hot';
        return 'moderate';
    }
}

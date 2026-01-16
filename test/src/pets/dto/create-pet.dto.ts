import { IsString, IsNumber, IsUrl, Min, Max, IsOptional } from 'class-validator';

export class CreatePetDto {
    @IsString()
    name: string;

    @IsString()
    species: string;

    @IsString()
    breed: string;

    @IsNumber()
    @Min(0)
    @Max(20)
    age: number;

    @IsNumber()
    @Min(1)
    @Max(10)
    energyLevel: number;

    @IsNumber()
    @Min(100)
    spaceRequired: number;

    @IsNumber()
    @Min(1)
    @Max(3)
    maintenanceLevel: number;

    @IsUrl()
    image: string;

    @IsOptional()
    @IsString()
    climatePreference?: string;

    @IsOptional()
    @IsNumber()
    minTemperatureTolerance?: number;

    @IsOptional()
    @IsNumber()
    maxTemperatureTolerance?: number;

    @IsOptional()
    humidityTolerant?: boolean;
}

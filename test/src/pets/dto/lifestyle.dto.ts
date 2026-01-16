import { IsString, IsNumber, IsIn, Min, Max, IsNotEmpty } from 'class-validator';

export class LifestyleDto {
    @IsString()
    @IsNotEmpty()
    location: string;

    @IsString()
    @IsIn(['apartment', 'house', 'studio'])
    livingArea: string;

    @IsNumber()
    @Min(200)
    @Max(10000)
    homeSize: number;

    @IsString()
    @IsIn(['low', 'medium', 'high'])
    freeTime: string;

    @IsNumber()
    @Min(1)
    @Max(10)
    activityLevel: number;
}

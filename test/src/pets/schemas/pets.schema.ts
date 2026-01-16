import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Pet extends Document {
  @Prop({ required: true }) name: string;
  @Prop({ required: true }) species: string;
  @Prop({ required: true }) breed: string;
  @Prop({ required: true, min: 0, max: 12 }) age: number;
  @Prop({ required: true, min: 1, max: 10 }) energyLevel: number;
  @Prop({ required: true, min: 100 }) spaceRequired: number;
  @Prop({ required: true, min: 1, max: 3 }) maintenanceLevel: number;
  @Prop({ required: true }) image: string;

  // Weather-related fields
  @Prop({ default: 'moderate', enum: ['cold', 'moderate', 'hot', 'any'] })
  climatePreference: string;

  @Prop({ default: 30 })
  minTemperatureTolerance: number;

  @Prop({ default: 90 })
  maxTemperatureTolerance: number;

  @Prop({ default: true })
  humidityTolerant: boolean;

  // Pet Store reference
  @Prop({ type: Types.ObjectId, ref: 'PetStore' })
  petStore: Types.ObjectId;
}

export const PetSchema = SchemaFactory.createForClass(Pet);
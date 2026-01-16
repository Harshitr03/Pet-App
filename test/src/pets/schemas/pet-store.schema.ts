import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class PetStore extends Document {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    address: string;

    @Prop({ required: true })
    city: string;

    @Prop({ required: true })
    state: string;

    @Prop({ required: true })
    zipCode: string;

    @Prop({ required: true })
    phone: string;

    @Prop()
    email: string;

    @Prop()
    website: string;

    @Prop({ type: [String], default: [] })
    operatingHours: string[];

    @Prop({ default: true })
    isActive: boolean;
}

export const PetStoreSchema = SchemaFactory.createForClass(PetStore);

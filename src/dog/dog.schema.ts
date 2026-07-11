import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type DogDocument = Dog & Document;

@Schema({ _id: false })
export class LocationDetails {
  @Prop({ required: true })
  lat: number;

  @Prop({ required: true })
  lng: number;

  @Prop({ required: true })
  name: string; // Area name in Maejo University, e.g., "หน้าหอสมุด"

  @Prop({ default: true })
  visible: boolean; // Toggle to show/hide on frontend map
}

export const LocationDetailsSchema = SchemaFactory.createForClass(LocationDetails);

@Schema({ timestamps: true })
export class Dog {
  @Prop({ required: true })
  name: string;

  @Prop({ default: '' })
  breed: string;

  @Prop({ required: true, enum: ['Male', 'Female'] })
  gender: string;

  @Prop({ required: true, default: false })
  vaccinated: boolean;

  @Prop({ required: true, enum: ['friendly', 'wary', 'danger'] })
  status: string; // 'friendly' (green), 'wary' (yellow), 'danger' (red)

  @Prop({ required: true })
  personality: string; // e.g. "Loves being around students"

  @Prop({ default: '' })
  description: string;

  @Prop({ required: true })
  image: string; // Image URL or local file path

  @Prop({ type: LocationDetailsSchema, required: true })
  location: LocationDetails;
}

export const DogSchema = SchemaFactory.createForClass(Dog);

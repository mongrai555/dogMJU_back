import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, unique: true, index: true, trim: true })
  username: string;

  @Prop({ required: true })
  password?: string; // Optional in some code contexts but required in DB

  @Prop({ required: true, enum: ['admin', 'staff'], default: 'staff' })
  role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);

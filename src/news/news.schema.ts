import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type NewsDocument = News & Document;

@Schema({ timestamps: true })
export class News {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  content: string;

  @Prop({ required: true })
  image: string; // Image path or URL

  @Prop({ required: true, enum: ['Health Update', 'Technology', 'Community'] })
  category: string; // 'Health Update', 'Technology', 'Community'

  @Prop({ default: Date.now })
  date: Date;

  @Prop({ default: 0 })
  views: number;
}

export const NewsSchema = SchemaFactory.createForClass(News);

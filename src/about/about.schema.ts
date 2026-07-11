import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AboutDocument = About & Document;

@Schema({ _id: false })
export class TeamMember {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  role: string;

  @Prop({ required: true })
  studentId: string;

  @Prop({ default: '' })
  image: string; // Member photo URL or path
}

export const TeamMemberSchema = SchemaFactory.createForClass(TeamMember);

@Schema({ timestamps: true })
export class About {
  @Prop({ required: true, default: 'Maejo University Dogs Point System' })
  description: string;

  @Prop({ type: [TeamMemberSchema], default: [] })
  teamMembers: TeamMember[];
}

export const AboutSchema = SchemaFactory.createForClass(About);

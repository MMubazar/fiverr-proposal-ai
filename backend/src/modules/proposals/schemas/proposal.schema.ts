import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type ProposalDocument = HydratedDocument<Proposal>;

@Schema({ timestamps: true })
export class Proposal {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true, index: true })
  user: Types.ObjectId;

  @Prop({ required: true, trim: true })
  jobTitle: string;

  @Prop({ required: true })
  jobDescription: string;

  @Prop({ type: [String], default: [] })
  skills: string[];

  @Prop({ default: 'Fiverr' })
  platform: string;

  @Prop({ default: 'professional' })
  tone: string;

  @Prop({ default: '' })
  proposal: string;

  @Prop({ default: '' })
  coverLetter: string;

  @Prop({ default: '' })
  followUp: string;

  @Prop({ default: false })
  saved: boolean;

  // 0-100 heuristic "win likelihood" score for the dashboard
  @Prop({ default: 0 })
  score: number;

  @Prop({ default: 'completed', enum: ['draft', 'completed'] })
  status: string;
}

export const ProposalSchema = SchemaFactory.createForClass(Proposal);
ProposalSchema.index({ user: 1, createdAt: -1 });

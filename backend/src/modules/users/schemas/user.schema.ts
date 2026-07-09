import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;
export type UserPlan = 'free' | 'pro' | 'agency';

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true, select: false })
  password: string;

  @Prop({
    type: String,
    enum: ['free', 'pro', 'agency'],
    default: 'free',
  })
  plan: UserPlan;

  @Prop({ default: '' })
  avatarUrl: string;

  @Prop({ default: '' })
  headline: string;

  @Prop({ type: [String], default: [] })
  skills: string[];

  // usage counters
  @Prop({ default: 0 })
  proposalsGenerated: number;

  @Prop({ default: 0 })
  monthlyUsage: number;

  @Prop({ type: Date, default: null })
  usageResetAt: Date | null;
}

export const UserSchema = SchemaFactory.createForClass(User);

UserSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    const r = ret as unknown as Record<string, unknown>;
    delete r.password;
    delete r.__v;
    return ret;
  },
});

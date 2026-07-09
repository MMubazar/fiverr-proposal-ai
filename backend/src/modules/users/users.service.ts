import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';

const PLAN_LIMITS: Record<string, number> = {
  free: 15,
  pro: 500,
  agency: 100000,
};

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  planLimit(plan: string): number {
    return PLAN_LIMITS[plan] ?? PLAN_LIMITS.free;
  }

  create(data: Partial<User>) {
    return this.userModel.create(data);
  }

  findByEmail(email: string, withPassword = false) {
    const query = this.userModel.findOne({ email: email.toLowerCase() });
    if (withPassword) query.select('+password');
    return query.exec();
  }

  findById(id: string) {
    return this.userModel.findById(id).exec();
  }

  update(id: string, data: Partial<User>) {
    return this.userModel
      .findByIdAndUpdate(id, data, { new: true })
      .exec();
  }

  /** Rolls the monthly window if expired, then increments usage counters. */
  async incrementUsage(id: string) {
    const user = await this.userModel.findById(id).exec();
    if (!user) return null;

    const now = new Date();
    if (!user.usageResetAt || user.usageResetAt < now) {
      user.monthlyUsage = 0;
      const reset = new Date(now);
      reset.setMonth(reset.getMonth() + 1);
      user.usageResetAt = reset;
    }
    user.monthlyUsage += 1;
    user.proposalsGenerated += 1;
    await user.save();
    return user;
  }

  async hasQuota(id: string): Promise<boolean> {
    const user = await this.userModel.findById(id).exec();
    if (!user) return false;
    if (user.usageResetAt && user.usageResetAt < new Date()) return true;
    return user.monthlyUsage < this.planLimit(user.plan);
  }
}

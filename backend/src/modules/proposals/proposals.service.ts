import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Proposal, ProposalDocument } from './schemas/proposal.schema';
import { SaveProposalDto, UpdateProposalDto } from './dto/proposal.dto';

@Injectable()
export class ProposalsService {
  constructor(
    @InjectModel(Proposal.name)
    private readonly model: Model<ProposalDocument>,
  ) {}

  /** Lightweight heuristic "win score" used for the dashboard success metric. */
  static scoreOf(text: string): number {
    if (!text) return 0;
    const words = text.trim().split(/\s+/).length;
    let score = 55;
    if (words >= 110 && words <= 220) score += 18;
    if (/\?/.test(text)) score += 8; // ends with a question / CTA
    if (/•|\n-|\n\d\./.test(text)) score += 9; // has a scannable plan
    if (!/I am excited to apply|to whom it may concern/i.test(text)) score += 6;
    if (words > 0) score += Math.min(4, Math.floor(words / 60));
    return Math.max(40, Math.min(99, score));
  }

  create(userId: string, data: SaveProposalDto) {
    return this.model.create({
      ...data,
      user: new Types.ObjectId(userId),
      score: ProposalsService.scoreOf(data.proposal ?? ''),
    });
  }

  async findAll(userId: string, opts: { saved?: boolean; q?: string } = {}) {
    const filter: Record<string, unknown> = {
      user: new Types.ObjectId(userId),
    };
    if (opts.saved) filter.saved = true;
    if (opts.q) filter.jobTitle = { $regex: opts.q, $options: 'i' };
    return this.model.find(filter).sort({ createdAt: -1 }).limit(200).exec();
  }

  async findOne(userId: string, id: string) {
    if (!Types.ObjectId.isValid(id)) throw new NotFoundException('Not found');
    const doc = await this.model.findById(id).exec();
    if (!doc) throw new NotFoundException('Proposal not found');
    if (doc.user.toString() !== userId) throw new ForbiddenException();
    return doc;
  }

  async update(userId: string, id: string, data: UpdateProposalDto) {
    const doc = await this.findOne(userId, id);
    Object.assign(doc, data);
    if (data.proposal !== undefined) {
      doc.score = ProposalsService.scoreOf(data.proposal);
    }
    await doc.save();
    return doc;
  }

  async toggleSaved(userId: string, id: string) {
    const doc = await this.findOne(userId, id);
    doc.saved = !doc.saved;
    await doc.save();
    return doc;
  }

  async remove(userId: string, id: string) {
    const doc = await this.findOne(userId, id);
    await doc.deleteOne();
    return { id };
  }

  async stats(userId: string) {
    const uid = new Types.ObjectId(userId);
    const [total, saved, docs] = await Promise.all([
      this.model.countDocuments({ user: uid }),
      this.model.countDocuments({ user: uid, saved: true }),
      this.model
        .find({ user: uid })
        .select('score createdAt platform')
        .sort({ createdAt: -1 })
        .limit(120)
        .exec(),
    ]);

    const avgScore = docs.length
      ? Math.round(docs.reduce((s, d) => s + (d.score || 0), 0) / docs.length)
      : 0;

    // Last 7 days activity series
    const days: { label: string; date: string; count: number }[] = [];
    const dayMs = 24 * 60 * 60 * 1000;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const labels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today.getTime() - i * dayMs);
      days.push({ label: labels[d.getDay()], date: d.toISOString(), count: 0 });
    }
    for (const doc of docs) {
      const created = new Date(
        (doc as unknown as { createdAt: Date }).createdAt,
      );
      created.setHours(0, 0, 0, 0);
      const bucket = days.find(
        (x) => new Date(x.date).getTime() === created.getTime(),
      );
      if (bucket) bucket.count += 1;
    }

    // Platform breakdown
    const platformMap = new Map<string, number>();
    for (const doc of docs) {
      const p = doc.platform || 'Other';
      platformMap.set(p, (platformMap.get(p) ?? 0) + 1);
    }
    const platforms = Array.from(platformMap.entries()).map(
      ([name, value]) => ({ name, value }),
    );

    return {
      totalProposals: total,
      savedProposals: saved,
      avgScore,
      activity: days.map((d) => ({ label: d.label, count: d.count })),
      platforms,
    };
  }
}

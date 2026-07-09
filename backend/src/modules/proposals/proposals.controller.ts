import {
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Res,
  UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import type { Response } from 'express';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { AiService, GenerationKind } from '../ai/ai.service';
import { GenerationInput } from '../ai/prompt.builder';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UsersService } from '../users/users.service';
import {
  GenerateProposalDto,
  SaveProposalDto,
  UpdateProposalDto,
} from './dto/proposal.dto';
import { ProposalsService } from './proposals.service';

@Controller('proposals')
@UseGuards(JwtAuthGuard)
export class ProposalsController {
  constructor(
    private readonly proposals: ProposalsService,
    private readonly ai: AiService,
    private readonly users: UsersService,
  ) {}

  @Get('stats')
  stats(@CurrentUser('userId') userId: string) {
    return this.proposals.stats(userId);
  }

  @Get()
  findAll(
    @CurrentUser('userId') userId: string,
    @Query('saved') saved?: string,
    @Query('q') q?: string,
  ) {
    return this.proposals.findAll(userId, { saved: saved === 'true', q });
  }

  @Get(':id')
  findOne(@CurrentUser('userId') userId: string, @Param('id') id: string) {
    return this.proposals.findOne(userId, id);
  }

  @Post()
  create(
    @CurrentUser('userId') userId: string,
    @Body() dto: SaveProposalDto,
  ) {
    return this.proposals.create(userId, dto);
  }

  @Patch(':id')
  update(
    @CurrentUser('userId') userId: string,
    @Param('id') id: string,
    @Body() dto: UpdateProposalDto,
  ) {
    return this.proposals.update(userId, id, dto);
  }

  @Post(':id/save')
  toggleSaved(
    @CurrentUser('userId') userId: string,
    @Param('id') id: string,
  ) {
    return this.proposals.toggleSaved(userId, id);
  }

  @Delete(':id')
  remove(@CurrentUser('userId') userId: string, @Param('id') id: string) {
    return this.proposals.remove(userId, id);
  }

  /**
   * Server-Sent Events stream that generates the proposal, cover letter and
   * follow-up sequentially, streaming each token, then persists the result.
   */
  @Post('generate/stream')
  @Throttle({ default: { limit: 20, ttl: 60 } })
  async generateStream(
    @CurrentUser() user: AuthUser,
    @Body() dto: GenerateProposalDto,
    @Res() res: Response,
  ) {
    res.locals.isStream = true;

    const hasQuota = await this.users.hasQuota(user.userId);
    if (!hasQuota) {
      throw new ForbiddenException(
        'You have reached your plan limit for this month. Upgrade to keep generating.',
      );
    }

    const profile = await this.users.findById(user.userId);
    const input: GenerationInput = {
      jobTitle: dto.jobTitle,
      jobDescription: dto.jobDescription,
      skills: dto.skills?.length ? dto.skills : profile?.skills ?? [],
      platform: dto.platform,
      tone: dto.tone,
      freelancerName: profile?.name,
      freelancerHeadline: profile?.headline,
    };

    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    });
    const send = (event: string, data: unknown) => {
      res.write(`event: ${event}\n`);
      res.write(`data: ${JSON.stringify(data)}\n\n`);
    };

    const sections: { kind: GenerationKind; label: string }[] = [
      { kind: 'proposal', label: 'Proposal' },
      { kind: 'coverLetter', label: 'Cover Letter' },
      { kind: 'followUp', label: 'Follow-Up' },
    ];

    const result: Record<GenerationKind, string> = {
      proposal: '',
      coverLetter: '',
      followUp: '',
    };

    try {
      send('meta', { fallback: this.ai.usingFallback });
      for (const section of sections) {
        send('section', { kind: section.kind, label: section.label });
        for await (const chunk of this.ai.stream(section.kind, input)) {
          result[section.kind] += chunk;
          send('chunk', { kind: section.kind, text: chunk });
        }
      }

      const saved = await this.proposals.create(user.userId, {
        ...dto,
        proposal: result.proposal.trim(),
        coverLetter: result.coverLetter.trim(),
        followUp: result.followUp.trim(),
      });
      await this.users.incrementUsage(user.userId);

      send('done', {
        id: saved.id,
        score: saved.score,
        createdAt: (saved as unknown as { createdAt: Date }).createdAt,
      });
    } catch (err) {
      send('error', {
        message: err instanceof Error ? err.message : 'Generation failed',
      });
    } finally {
      res.end();
    }
  }
}

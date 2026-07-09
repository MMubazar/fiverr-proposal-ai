import { GoogleGenerativeAI } from '@google/generative-ai';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  buildCoverLetterPrompt,
  buildFollowUpPrompt,
  buildProposalPrompt,
  fallbackCoverLetter,
  fallbackFollowUp,
  fallbackProposal,
  GenerationInput,
} from './prompt.builder';

export type GenerationKind = 'proposal' | 'coverLetter' | 'followUp';

@Injectable()
export class AiService {
  private readonly logger = new Logger('AiService');
  private readonly client: GoogleGenerativeAI | null;
  private readonly modelName: string;

  constructor(private readonly config: ConfigService) {
    const apiKey = this.config.get<string>('gemini.apiKey');
    this.modelName =
      this.config.get<string>('gemini.model') ?? 'gemini-2.0-flash';
    this.client = apiKey ? new GoogleGenerativeAI(apiKey) : null;
    if (!this.client) {
      this.logger.warn(
        'GEMINI_API_KEY not set — using built-in fallback generator (demo mode).',
      );
    }
  }

  get usingFallback(): boolean {
    return this.client === null;
  }

  private promptFor(kind: GenerationKind, input: GenerationInput): string {
    switch (kind) {
      case 'coverLetter':
        return buildCoverLetterPrompt(input);
      case 'followUp':
        return buildFollowUpPrompt(input);
      default:
        return buildProposalPrompt(input);
    }
  }

  private fallbackFor(kind: GenerationKind, input: GenerationInput): string {
    switch (kind) {
      case 'coverLetter':
        return fallbackCoverLetter(input);
      case 'followUp':
        return fallbackFollowUp(input);
      default:
        return fallbackProposal(input);
    }
  }

  /**
   * Streams generated text chunk-by-chunk. Falls back to a word-by-word
   * stream of the local generator when Gemini is unavailable or errors.
   */
  async *stream(
    kind: GenerationKind,
    input: GenerationInput,
  ): AsyncGenerator<string> {
    if (!this.client) {
      yield* this.streamFallback(kind, input);
      return;
    }
    try {
      const model = this.client.getGenerativeModel({ model: this.modelName });
      const result = await model.generateContentStream(
        this.promptFor(kind, input),
      );
      for await (const chunk of result.stream) {
        const text = chunk.text();
        if (text) yield text;
      }
    } catch (err) {
      this.logger.error(
        `Gemini stream failed (${kind}), using fallback`,
        err instanceof Error ? err.message : String(err),
      );
      yield* this.streamFallback(kind, input);
    }
  }

  private async *streamFallback(
    kind: GenerationKind,
    input: GenerationInput,
  ): AsyncGenerator<string> {
    const text = this.fallbackFor(kind, input);
    const tokens = text.match(/\S+\s*/g) ?? [text];
    for (const token of tokens) {
      yield token;
    }
  }

  /** Non-streaming single-shot generation. */
  async generate(
    kind: GenerationKind,
    input: GenerationInput,
  ): Promise<string> {
    if (!this.client) return this.fallbackFor(kind, input);
    try {
      const model = this.client.getGenerativeModel({ model: this.modelName });
      const result = await model.generateContent(this.promptFor(kind, input));
      return result.response.text().trim() || this.fallbackFor(kind, input);
    } catch (err) {
      this.logger.error(
        `Gemini generate failed (${kind}), using fallback`,
        err instanceof Error ? err.message : String(err),
      );
      return this.fallbackFor(kind, input);
    }
  }
}

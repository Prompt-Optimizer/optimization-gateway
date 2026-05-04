import { Injectable } from '@nestjs/common';
import { AiProvider, OptimizationStatus } from '@prompt-optimizer/common-lib/enums';
import { v4 as uuidv4 } from 'uuid';

import { ConfigService } from '@app/config';

import { OptimizationEventPublisher } from '../infrastructure';
import { OptimizationService } from '../services';

import type { StartOptimizationInput } from './inputs';

const ALL_PROVIDERS = Object.values(AiProvider);

@Injectable()
export class StartOptimizationHandler {
  constructor(
    private readonly optimizationService: OptimizationService,
    private readonly eventPublisher: OptimizationEventPublisher,
    private readonly config: ConfigService,
  ) {}

  async execute(input: StartOptimizationInput): Promise<{ runId: string }> {
    const runId = uuidv4();
    const providers = input.providers ?? ALL_PROVIDERS;
    const promptsPerProvider = input.promptsPerProvider ?? this.config.defaultPromptsPerProvider;
    const totalPrompts = providers.length * promptsPerProvider;

    await this.optimizationService.create({
      runId,
      userId: input.userId,
      status: OptimizationStatus.PENDING,
      inputPrompt: input.inputPrompt,
      promptsPerProvider,
      totalPrompts,
      optimizationCriteria: input.optimizationCriteria,
      evaluation: input.evaluation,
    });

    const baseEvent = { runId, userId: input.userId, timestamp: new Date().toISOString() };

    for (const provider of providers) {
      this.eventPublisher.publishPromptGenerate({
        ...baseEvent,
        inputPrompt: input.inputPrompt,
        provider,
        promptsPerProvider,
        optimizationCriteria: input.optimizationCriteria,
        evaluation: input.evaluation,
      });
    }

    this.eventPublisher.publishOptimizationInit({ ...baseEvent, totalPrompts });

    return { runId };
  }
}

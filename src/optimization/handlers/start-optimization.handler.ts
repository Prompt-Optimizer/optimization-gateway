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
    const { promptsConfig } = this.config;
    const totalGeneratedPrompts = input.totalPrompts ?? promptsConfig.totalPrompts;
    const testsPerPrompt = input.evaluationModels?.length ?? input.testsPerPrompt ?? promptsConfig.testsPerPrompt;
    const totalEvaluations = totalGeneratedPrompts * testsPerPrompt;
    const distribution = this.distributeAcrossProviders(totalGeneratedPrompts);

    await this.optimizationService.create({
      runId,
      userId: input.userId,
      status: OptimizationStatus.PENDING,
      inputPrompt: input.inputPrompt,
      totalGeneratedPrompts,
      totalEvaluations,
      optimizationCriteria: input.optimizationCriteria,
      evaluation: input.evaluation,
    });

    const baseEvent = { runId, userId: input.userId, timestamp: new Date().toISOString() };

    for (const [provider, promptsPerProvider] of distribution) {
      if (promptsPerProvider === 0) continue;

      this.eventPublisher.publishPromptGenerate({
        ...baseEvent,
        inputPrompt: input.inputPrompt,
        provider,
        promptsPerProvider,
        optimizationCriteria: input.optimizationCriteria,
        evaluation: input.evaluation,
        evaluationModels: input.evaluationModels,
        testsPerPrompt: input.evaluationModels ? undefined : input.testsPerPrompt,
      });
    }

    this.eventPublisher.publishOptimizationInit({
      ...baseEvent,
      totalGeneratedPrompts,
      totalEvaluations,
    });

    return { runId };
  }

  private distributeAcrossProviders(total: number): Map<AiProvider, number> {
    const base = Math.floor(total / ALL_PROVIDERS.length);
    const remainder = total % ALL_PROVIDERS.length;

    return new Map(ALL_PROVIDERS.map((p, i) => [p, base + (i < remainder ? 1 : 0)]));
  }
}

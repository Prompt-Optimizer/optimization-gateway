import { Injectable } from '@nestjs/common';

import { OptimizationService } from '../services';

import type { GetResultInput } from './inputs';
import type { GetResultOutput } from './outputs';

@Injectable()
export class GetResultHandler {
  constructor(private readonly optimizationService: OptimizationService) {}

  async execute(input: GetResultInput): Promise<GetResultOutput> {
    const { runId, page = 1, limit = 20 } = input;

    const optimization = await this.optimizationService.getByRunId(runId);
    const [prompts, total] = await Promise.all([
      this.optimizationService.getPromptResultsPaginated(runId, page, limit),
      this.optimizationService.countPromptResults(runId),
    ]);

    return { optimization, prompts, pagination: { page, limit, total } };
  }
}

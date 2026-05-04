import { Injectable } from '@nestjs/common';

import { OptimizationService } from '../services';

import type { GetStatusInput } from './inputs';
import type { GetStatusOutput } from './outputs';

@Injectable()
export class GetStatusHandler {
  constructor(private readonly optimizationService: OptimizationService) {}

  async execute(input: GetStatusInput): Promise<GetStatusOutput> {
    const [optimization, processedCount] = await Promise.all([
      this.optimizationService.getByRunId(input.runId),
      this.optimizationService.countPromptResults(input.runId),
    ]);

    return { optimization, processedCount };
  }
}

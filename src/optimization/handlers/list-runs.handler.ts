import { Injectable } from '@nestjs/common';

import { OptimizationService } from '../services';

import type { ListRunsInput } from './inputs';
import type { ListRunsOutput } from './outputs';

@Injectable()
export class ListRunsHandler {
  constructor(private readonly optimizationService: OptimizationService) {}

  async execute(input: ListRunsInput): Promise<ListRunsOutput> {
    const { userId, page = 1, limit = 20 } = input;

    const { runs, total } = await this.optimizationService.getRunsByUser(userId, page, limit);

    return { runs, pagination: { page, limit, total } };
  }
}

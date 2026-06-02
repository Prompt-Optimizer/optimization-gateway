import { Injectable, NotFoundException } from '@nestjs/common';

import { OptimizationRepository, PromptResultRepository } from '../infrastructure';
import type { OptimizationEntity, PromptResultEntity } from '../interfaces';

import type { CreateOptimizationParams } from './params';

@Injectable()
export class OptimizationService {
  constructor(
    private readonly optimizationRepository: OptimizationRepository,
    private readonly promptResultRepository: PromptResultRepository,
  ) {}

  create(params: CreateOptimizationParams): Promise<OptimizationEntity> {
    return this.optimizationRepository.create(params);
  }

  async getByRunId(runId: string): Promise<OptimizationEntity> {
    const optimization = await this.optimizationRepository.findByRunId(runId);
    if (!optimization) {
      throw new NotFoundException(`Optimization ${runId} not found`);
    }
    return optimization;
  }

  countPromptResults(runId: string): Promise<number> {
    return this.promptResultRepository.countByRunId(runId);
  }

  getPromptResultsPaginated(runId: string, page: number, limit: number): Promise<PromptResultEntity[]> {
    return this.promptResultRepository.findByRunIdPaginated(runId, page, limit);
  }

  async getRunsByUser(
    userId: string,
    page: number,
    limit: number,
  ): Promise<{ runs: OptimizationEntity[]; total: number }> {
    const [runs, total] = await Promise.all([
      this.optimizationRepository.findByUserIdPaginated(userId, page, limit),
      this.optimizationRepository.countByUserId(userId),
    ]);

    return { runs, total };
  }
}

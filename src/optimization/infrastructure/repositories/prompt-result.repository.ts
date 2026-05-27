import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import type { PromptResultEntity } from '../../interfaces';
import { PromptResult, PromptResultDocument } from '../mongo';

@Injectable()
export class PromptResultRepository {
  constructor(
    @InjectModel(PromptResult.name)
    private readonly model: Model<PromptResultDocument>,
  ) {}

  countByRunId(runId: string): Promise<number> {
    return this.model.countDocuments({ run_id: runId }).exec();
  }

  findByRunIdPaginated(runId: string, page: number, limit: number): Promise<PromptResultEntity[]> {
    return this.model
      .find({ run_id: runId })
      .sort({ score: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean<PromptResultEntity[]>()
      .exec();
  }
}

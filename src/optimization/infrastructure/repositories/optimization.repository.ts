import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import type { OptimizationEntity } from '../../interfaces';
import type { CreateOptimizationParams } from '../../services/params';
import { Optimization, OptimizationDocument } from '../mongo';

@Injectable()
export class OptimizationRepository {
  constructor(
    @InjectModel(Optimization.name)
    private readonly model: Model<OptimizationDocument>,
  ) {}

  async create(params: CreateOptimizationParams): Promise<OptimizationEntity> {
    return await this.model.create(params);
  }

  findByRunId(runId: string): Promise<OptimizationEntity | null> {
    return this.model.findOne({ runId }).lean<OptimizationEntity>().exec();
  }
}

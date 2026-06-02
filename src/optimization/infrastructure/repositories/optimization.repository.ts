import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import type { OptimizationEntity } from '../../interfaces';
import type { CreateOptimizationParams } from '../../services/params';
import { Optimization, OptimizationDocument } from '../mongo';

interface OptimizationLeanDoc extends Omit<OptimizationEntity, 'createdAt'> {
  created_at: Date;
}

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

  countByUserId(userId: string): Promise<number> {
    return this.model.countDocuments({ userId }).exec();
  }

  async findByUserIdPaginated(userId: string, page: number, limit: number): Promise<OptimizationEntity[]> {
    const docs = await this.model
      .find({ userId })
      .select({ _id: 0, __v: 0, updated_at: 0 })
      .sort({ created_at: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean<OptimizationLeanDoc[]>()
      .exec();

    return docs.map(({ created_at, ...rest }) => ({
      ...rest,
      createdAt: created_at.toISOString(),
    }));
  }
}

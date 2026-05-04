import type { OptimizationEntity } from '../../interfaces';

export interface GetStatusOutput {
  optimization: OptimizationEntity;
  processedCount: number;
}

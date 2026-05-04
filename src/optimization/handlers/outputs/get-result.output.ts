import type { OptimizationEntity, Pagination, PromptResultEntity } from '../../interfaces';

export interface GetResultOutput {
  optimization: OptimizationEntity;
  prompts: PromptResultEntity[];
  pagination: Pagination;
}

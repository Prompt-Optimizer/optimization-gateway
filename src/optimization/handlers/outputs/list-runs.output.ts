import type { OptimizationEntity, Pagination } from '../../interfaces';

export interface ListRunsOutput {
  runs: OptimizationEntity[];
  pagination: Pagination;
}

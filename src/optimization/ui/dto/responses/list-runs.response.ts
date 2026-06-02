import type { OptimizationEntity, Pagination } from '../../../interfaces';

export interface ListRunsResponse {
  runs: OptimizationEntity[];
  pagination: Pagination;
}

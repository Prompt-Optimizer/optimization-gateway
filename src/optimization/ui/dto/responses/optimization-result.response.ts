import type { OptimizationStatus } from '@prompt-optimizer/common-lib/enums';

import type { OptimizationMetrics, Pagination, PromptResultEntity } from '../../../interfaces';

export interface OptimizationResultResponse {
  runId: string;
  status: OptimizationStatus;
  bestPromptId?: string;
  metrics?: OptimizationMetrics;
  prompts: PromptResultEntity[];
  pagination: Pagination;
}

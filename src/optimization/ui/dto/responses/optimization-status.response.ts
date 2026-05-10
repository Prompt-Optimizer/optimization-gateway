import type { OptimizationStatus } from '@prompt-optimizer/common-lib/enums';

export interface OptimizationStatusResponse {
  runId: string;
  status: OptimizationStatus;
  totalGeneratedPrompts: number;
  totalEvaluations: number;
  processedCount: number;
}

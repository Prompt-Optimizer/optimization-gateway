import type { OptimizationStatus } from '@prompt-optimizer/common-lib/enums';

export interface OptimizationStatusResponse {
  runId: string;
  status: OptimizationStatus;
  totalPrompts: number;
  processedCount: number;
}

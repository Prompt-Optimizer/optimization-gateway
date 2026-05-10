import type { OptimizationStatus } from '@prompt-optimizer/common-lib/enums';
import type { EvaluationConfig, OptimizationCriterion } from '@prompt-optimizer/common-lib/events';

export interface CreateOptimizationParams {
  runId: string;
  userId: string;
  status: OptimizationStatus;
  inputPrompt?: string;
  totalGeneratedPrompts: number;
  totalEvaluations: number;
  optimizationCriteria: OptimizationCriterion[];
  evaluation: EvaluationConfig;
}

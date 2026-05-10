import type { OptimizationStatus } from '@prompt-optimizer/common-lib/enums';
import type { EvaluationConfig, OptimizationCriterion } from '@prompt-optimizer/common-lib/events';

import type { OptimizationMetrics } from './optimization-metrics';

export interface OptimizationEntity {
  runId: string;
  userId: string;
  status: OptimizationStatus;
  inputPrompt?: string;
  totalGeneratedPrompts: number;
  totalEvaluations: number;
  optimizationCriteria: OptimizationCriterion[];
  evaluation: EvaluationConfig;
  bestPromptId?: string;
  metrics?: OptimizationMetrics;
  error?: string;
}

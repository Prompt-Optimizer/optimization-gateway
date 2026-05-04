import type { AiProvider } from '@prompt-optimizer/common-lib/enums';
import type { EvaluationConfig, OptimizationCriterion } from '@prompt-optimizer/common-lib/events';

export interface StartOptimizationInput {
  userId: string;
  inputPrompt: string;
  providers?: AiProvider[];
  optimizationCriteria: OptimizationCriterion[];
  evaluation: EvaluationConfig;
  promptsPerProvider?: number;
}

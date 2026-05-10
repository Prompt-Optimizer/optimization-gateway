import type { EvaluationConfig, OptimizationCriterion } from '@prompt-optimizer/common-lib/events';

export interface StartOptimizationInput {
  userId: string;
  inputPrompt?: string;
  totalPrompts?: number;
  testsPerPrompt?: number;
  evaluationModels?: string[];
  optimizationCriteria: OptimizationCriterion[];
  evaluation: EvaluationConfig;
}

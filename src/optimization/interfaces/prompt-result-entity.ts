export interface TokenUsageData {
  input: number;
  output: number;
  cachedInput: number;
}

export interface CostMetricsData {
  tokenUsage: TokenUsageData;
  cost: number;
  executionTimeMs: number;
}

export interface PromptResultEntity {
  promptId: string;
  runId: string;
  userId: string;
  generatedPrompt: string;
  evaluationModel?: string;
  actualOutput?: string;
  quality?: number;
  score?: number;
  generationMetrics: CostMetricsData;
  runMetrics?: CostMetricsData;
  scoringMetrics?: CostMetricsData;
}

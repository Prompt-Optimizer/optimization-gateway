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

export interface McdmScoresData {
  final: number;
  topsis: number;
  edas: number;
  waspas: number;
  combined: number;
  penalty: number;
}

export interface PromptResultEntity {
  testId: string;
  promptId: string;
  runId: string;
  userId: string;
  generatedPrompt: string;
  evaluationModel?: string;
  actualOutput?: string;
  quality?: number;
  score?: number;
  mcdmScores?: McdmScoresData;
  generationMetrics: CostMetricsData;
  runMetrics?: CostMetricsData;
  scoringMetrics?: CostMetricsData;
}

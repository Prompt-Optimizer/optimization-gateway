export interface OptimizationMetrics {
  totalCost: number;
  totalDurationMs: number;
  totalTokens?: number;
}

export interface RankingEntry {
  testId: string;
  score: number;
}

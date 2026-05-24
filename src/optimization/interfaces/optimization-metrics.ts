export interface OptimizationMetrics {
  totalCost: number;
  totalDurationMs: number;
  totalTokens?: number;
}

export interface RankingEntry {
  promptId: string;
  score: number;
}

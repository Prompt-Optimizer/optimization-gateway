import type { AiProvider } from '@prompt-optimizer/common-lib/enums';

export interface TokenUsageData {
  input: number;
  output: number;
  cachedInput: number;
}

export interface PhaseMetricsData {
  tokenUsage: TokenUsageData;
  cost: number;
  executionTime: number;
  quality: number;
}

export interface PromptResultEntity {
  promptId: string;
  runId: string;
  userId: string;
  generatedPrompt: string;
  provider: AiProvider;
  model: string;
  generation: PhaseMetricsData;
  actualOutput?: string;
  score?: number;
  evaluation?: PhaseMetricsData;
}

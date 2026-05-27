export const SSE_EVENT_TYPE = {
  PROMPT_GENERATED: 'prompt_generated',
  PROMPT_EVALUATED: 'prompt_evaluated',
  AGGREGATION_STARTED: 'aggregation_started',
  COMPLETED: 'completed',
  FAILED: 'failed',
} as const;

export interface SseEvent {
  type: (typeof SSE_EVENT_TYPE)[keyof typeof SSE_EVENT_TYPE];
  data: Record<string, unknown>;
}

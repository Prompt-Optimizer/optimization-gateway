import { Injectable } from '@nestjs/common';
import type { PromptEvaluatedEvent } from '@prompt-optimizer/common-lib/events';

import { EventBus, SSE_EVENT_TYPE } from '../services/sse';

@Injectable()
export class PromptEvaluatedHandler {
  constructor(private readonly eventBus: EventBus) {}

  execute(event: PromptEvaluatedEvent): void {
    this.eventBus.emit(event.runId, {
      type: SSE_EVENT_TYPE.PROMPT_EVALUATED,
      data: {
        runId: event.runId,
        testId: event.testId,
        promptId: event.promptId,
        quality: event.quality,
        metadata: event.metadata,
      },
    });
  }
}

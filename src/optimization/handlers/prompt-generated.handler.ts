import { Injectable } from '@nestjs/common';
import type { PromptGeneratedEvent } from '@prompt-optimizer/common-lib/events';

import { EventBus, SSE_EVENT_TYPE } from '../services/sse';

@Injectable()
export class PromptGeneratedHandler {
  constructor(private readonly eventBus: EventBus) {}

  execute(event: PromptGeneratedEvent): void {
    this.eventBus.emit(event.runId, {
      type: SSE_EVENT_TYPE.PROMPT_GENERATED,
      data: { runId: event.runId, promptId: event.promptId, model: event.model },
    });
  }
}

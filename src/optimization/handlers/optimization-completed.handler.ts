import { Injectable } from '@nestjs/common';
import type { OptimizationCompletedEvent } from '@prompt-optimizer/common-lib/events';

import { EventBus, SSE_EVENT_TYPE } from '../services/sse';

@Injectable()
export class OptimizationCompletedHandler {
  constructor(private readonly eventBus: EventBus) {}

  execute(event: OptimizationCompletedEvent): void {
    if (event.status === 'completed') {
      this.eventBus.emit(event.runId, {
        type: SSE_EVENT_TYPE.COMPLETED,
        data: { runId: event.runId },
      });
    } else {
      this.eventBus.emit(event.runId, {
        type: SSE_EVENT_TYPE.FAILED,
        data: { runId: event.runId, error: event.error ?? 'Unknown error' },
      });
    }

    this.eventBus.complete(event.runId);
  }
}

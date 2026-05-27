import { Injectable } from '@nestjs/common';
import type { AggregationStartedEvent } from '@prompt-optimizer/common-lib/events';

import { EventBus, SSE_EVENT_TYPE } from '../services/sse';

@Injectable()
export class AggregationStartedHandler {
  constructor(private readonly eventBus: EventBus) {}

  execute(event: AggregationStartedEvent): void {
    this.eventBus.emit(event.runId, {
      type: SSE_EVENT_TYPE.AGGREGATION_STARTED,
      data: { runId: event.runId },
    });
  }
}

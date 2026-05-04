import { Injectable } from '@nestjs/common';
import type { OptimizationCompletedEvent } from '@prompt-optimizer/common-lib/events';

import { OptimizationWsGateway } from '../ui/optimization.ws-gateway';

@Injectable()
export class OptimizationCompletedHandler {
  constructor(private readonly wsGateway: OptimizationWsGateway) {}

  execute(event: OptimizationCompletedEvent): void {
    if (event.status === 'completed') {
      this.wsGateway.emitCompleted(event.runId);
    } else {
      this.wsGateway.emitFailed(event.runId, event.error ?? 'Unknown error');
    }
  }
}

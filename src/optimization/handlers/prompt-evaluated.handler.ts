import { Injectable } from '@nestjs/common';
import type { PromptEvaluatedEvent } from '@prompt-optimizer/common-lib/events';

import { OptimizationWsGateway } from '../ui/optimization.ws-gateway';

@Injectable()
export class PromptEvaluatedHandler {
  constructor(private readonly wsGateway: OptimizationWsGateway) {}

  execute(event: PromptEvaluatedEvent): void {
    this.wsGateway.emitPromptEvaluated(event.runId, event.promptId);
  }
}

import { Injectable } from '@nestjs/common';
import type { PromptGeneratedEvent } from '@prompt-optimizer/common-lib/events';

import { OptimizationWsGateway } from '../ui/optimization.ws-gateway';

@Injectable()
export class PromptGeneratedHandler {
  constructor(private readonly wsGateway: OptimizationWsGateway) {}

  execute(event: PromptGeneratedEvent): void {
    this.wsGateway.emitPromptGenerated(event.runId, event.promptId, event.provider);
  }
}

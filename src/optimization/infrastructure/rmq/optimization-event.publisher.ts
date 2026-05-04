import { Inject, Injectable } from '@nestjs/common';
import type { OptimizationInitEvent, PromptGenerateEvent } from '@prompt-optimizer/common-lib/events';
import { RmqPublisher } from '@prompt-optimizer/common-lib/rmq';

import { ROUTING_KEYS } from '../../constants';

import { OPTIMIZATION_GATEWAY_PUBLISHER } from './constants/rmq.tokens';

@Injectable()
export class OptimizationEventPublisher {
  constructor(@Inject(OPTIMIZATION_GATEWAY_PUBLISHER) private readonly publisher: RmqPublisher) {}

  publishPromptGenerate(event: PromptGenerateEvent): void {
    this.publisher.publish(ROUTING_KEYS.PROMPT_GENERATE, event);
  }

  publishOptimizationInit(event: OptimizationInitEvent): void {
    this.publisher.publish(ROUTING_KEYS.OPTIMIZATION_INIT, event);
  }
}

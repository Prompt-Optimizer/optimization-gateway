import { Controller } from '@nestjs/common';
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices';
import { OptimizationStatus } from '@prompt-optimizer/common-lib/enums';
import type {
  PromptGeneratedEvent,
  PromptEvaluatedEvent,
  OptimizationCompletedEvent,
} from '@prompt-optimizer/common-lib/events';

import { ROUTING_KEYS } from '../constants';

import { OptimizationWsGateway } from './optimization.ws-gateway';

@Controller()
export class OptimizationConsumer {
  constructor(private readonly wsGateway: OptimizationWsGateway) {}

  @EventPattern(ROUTING_KEYS.PROMPT_GENERATED)
  handlePromptGenerated(@Payload() data: unknown, @Ctx() context: RmqContext): void {
    const channel = context.getChannelRef();
    const originalMsg = context.getMessage();
    const event = data as PromptGeneratedEvent;

    this.wsGateway.emitPromptGenerated(event.runId, event.promptId, event.provider);
    channel.ack(originalMsg);
  }

  @EventPattern(ROUTING_KEYS.PROMPT_EVALUATED)
  handlePromptEvaluated(@Payload() data: unknown, @Ctx() context: RmqContext): void {
    const channel = context.getChannelRef();
    const originalMsg = context.getMessage();
    const event = data as PromptEvaluatedEvent;

    this.wsGateway.emitPromptEvaluated(event.runId, event.promptId);
    channel.ack(originalMsg);
  }

  @EventPattern(ROUTING_KEYS.OPTIMIZATION_COMPLETED)
  async handleOptimizationCompleted(@Payload() data: unknown, @Ctx() context: RmqContext): Promise<void> {
    const channel = context.getChannelRef();
    const originalMsg = context.getMessage();
    const event = data as OptimizationCompletedEvent;

    if (event.status === 'completed') {
      this.wsGateway.emitCompleted(event.runId);
    } else {
      this.wsGateway.emitFailed(event.runId, event.error ?? 'Unknown error');
    }

    channel.ack(originalMsg);
  }
}

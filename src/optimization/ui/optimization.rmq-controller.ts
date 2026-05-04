import { Controller, UseInterceptors } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { RmqAckInterceptor } from '@prompt-optimizer/common-lib/rmq';

import { ROUTING_KEYS } from '../constants';
import { OptimizationCompletedHandler, PromptEvaluatedHandler, PromptGeneratedHandler } from '../handlers';

import { OptimizationCompletedEventDto, PromptEvaluatedEventDto, PromptGeneratedEventDto } from './dto';

@UseInterceptors(RmqAckInterceptor)
@Controller()
export class OptimizationRmqController {
  constructor(
    private readonly promptGeneratedHandler: PromptGeneratedHandler,
    private readonly promptEvaluatedHandler: PromptEvaluatedHandler,
    private readonly optimizationCompletedHandler: OptimizationCompletedHandler,
  ) {}

  @EventPattern(ROUTING_KEYS.PROMPT_GENERATED)
  handlePromptGenerated(@Payload() event: PromptGeneratedEventDto): void {
    this.promptGeneratedHandler.execute(event);
  }

  @EventPattern(ROUTING_KEYS.PROMPT_EVALUATED)
  handlePromptEvaluated(@Payload() event: PromptEvaluatedEventDto): void {
    this.promptEvaluatedHandler.execute(event);
  }

  @EventPattern(ROUTING_KEYS.OPTIMIZATION_COMPLETED)
  handleOptimizationCompleted(@Payload() event: OptimizationCompletedEventDto): void {
    this.optimizationCompletedHandler.execute(event);
  }
}

import { Controller, UseInterceptors } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { RmqAckInterceptor } from '@prompt-optimizer/common-lib/rmq';

import { ROUTING_KEYS } from '../constants';
import {
  AggregationStartedHandler,
  OptimizationCompletedHandler,
  PromptEvaluatedHandler,
  PromptGeneratedHandler,
} from '../handlers';

import {
  AggregationStartedEventDto,
  OptimizationCompletedEventDto,
  PromptEvaluatedEventDto,
  PromptGeneratedEventDto,
} from './dto';

@UseInterceptors(RmqAckInterceptor)
@Controller()
export class OptimizationRmqController {
  constructor(
    private readonly promptGeneratedHandler: PromptGeneratedHandler,
    private readonly promptEvaluatedHandler: PromptEvaluatedHandler,
    private readonly aggregationStartedHandler: AggregationStartedHandler,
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

  @EventPattern(ROUTING_KEYS.AGGREGATION_STARTED)
  handleAggregationStarted(@Payload() event: AggregationStartedEventDto): void {
    this.aggregationStartedHandler.execute(event);
  }

  @EventPattern(ROUTING_KEYS.OPTIMIZATION_COMPLETED)
  async handleOptimizationCompleted(@Payload() event: OptimizationCompletedEventDto): Promise<void> {
    await this.optimizationCompletedHandler.execute(event);
  }
}

import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RmqModule } from '@prompt-optimizer/common-lib/rmq';
import { RmqTopologyModule } from '@prompt-optimizer/common-lib/rmq-topology';

import { ConfigModule, ConfigService } from '../config';
import { UserModule } from '../user/user.module';

import { ROUTING_KEYS } from './constants';
import {
  AggregationStartedHandler,
  GetResultHandler,
  GetStatusHandler,
  ListRunsHandler,
  OptimizationCompletedHandler,
  PromptEvaluatedHandler,
  PromptGeneratedHandler,
  StartOptimizationHandler,
} from './handlers';
import {
  NOTIFICATION_PUBLISHER,
  OPTIMIZATION_GATEWAY_PUBLISHER,
  NotificationEventPublisher,
  Optimization,
  OptimizationEventPublisher,
  OptimizationRepository,
  OptimizationSchema,
  PromptResult,
  PromptResultRepository,
  PromptResultSchema,
} from './infrastructure';
import { EventBus, OptimizationSseService, OptimizationService } from './services';
import { OptimizationController, OptimizationRmqController } from './ui';

@Module({
  imports: [
    ConfigModule,
    UserModule,
    MongooseModule.forFeature([
      { name: Optimization.name, schema: OptimizationSchema },
      { name: PromptResult.name, schema: PromptResultSchema },
    ]),
    RmqModule.registerAsync({
      token: OPTIMIZATION_GATEWAY_PUBLISHER,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        url: config.rmq.optimizationGateway.url,
        exchange: config.rmq.optimizationGateway.exchange,
      }),
    }),
    RmqModule.registerAsync({
      token: NOTIFICATION_PUBLISHER,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        url: config.notification.url,
        exchange: config.notification.exchange,
      }),
    }),
    RmqTopologyModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        bindings: [
          {
            url: config.rmq.promptGeneration.url,
            exchange: config.rmq.promptGeneration.exchange,
            queue: config.rmq.promptGeneration.queue,
            routingKey: ROUTING_KEYS.PROMPT_GENERATED,
          },
          {
            url: config.rmq.promptEvaluation.url,
            exchange: config.rmq.promptEvaluation.exchange,
            queue: config.rmq.promptEvaluation.queue,
            routingKey: ROUTING_KEYS.PROMPT_EVALUATED,
          },
          {
            url: config.rmq.aggregator.url,
            exchange: config.rmq.aggregator.exchange,
            queue: config.rmq.aggregator.queue,
            routingKey: ROUTING_KEYS.AGGREGATION_STARTED,
          },
          {
            url: config.rmq.aggregator.url,
            exchange: config.rmq.aggregator.exchange,
            queue: config.rmq.aggregator.queue,
            routingKey: ROUTING_KEYS.OPTIMIZATION_COMPLETED,
          },
        ],
      }),
    }),
  ],
  controllers: [OptimizationController, OptimizationRmqController],
  providers: [
    OptimizationRepository,
    PromptResultRepository,
    OptimizationEventPublisher,
    NotificationEventPublisher,
    OptimizationService,
    {
      provide: EventBus,
      useClass: OptimizationSseService,
    },
    StartOptimizationHandler,
    GetStatusHandler,
    GetResultHandler,
    ListRunsHandler,
    PromptGeneratedHandler,
    PromptEvaluatedHandler,
    AggregationStartedHandler,
    OptimizationCompletedHandler,
  ],
})
export class OptimizationModule {}

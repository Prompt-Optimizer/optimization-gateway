import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Sse,
  Headers,
  type MessageEvent,
} from '@nestjs/common';
import { Observable, map } from 'rxjs';

import { GetResultHandler, GetStatusHandler, ListRunsHandler, StartOptimizationHandler } from '../handlers';
import { EventBus } from '../services/sse';

import { StartOptimizationDto } from './dto';
import type { ListRunsResponse, OptimizationResultResponse, OptimizationStatusResponse } from './dto';

@Controller('optimization')
export class OptimizationController {
  constructor(
    private readonly startOptimization: StartOptimizationHandler,
    private readonly getStatus: GetStatusHandler,
    private readonly getResult: GetResultHandler,
    private readonly listRuns: ListRunsHandler,
    private readonly eventBus: EventBus,
  ) {}

  @Post('start')
  @HttpCode(HttpStatus.CREATED)
  start(@Body() dto: StartOptimizationDto, @Headers('x-user-id') userId: string): Promise<{ runId: string }> {
    return this.startOptimization.execute({ ...dto, userId });
  }

  @Get('runs')
  runs(
    @Headers('x-user-id') userId: string,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
  ): Promise<ListRunsResponse> {
    return this.listRuns.execute({ userId, page, limit });
  }

  @Get(':runId/status')
  async status(@Param('runId') runId: string): Promise<OptimizationStatusResponse> {
    const { optimization, processedCount } = await this.getStatus.execute({ runId });
    return {
      runId: optimization.runId,
      status: optimization.status,
      totalGeneratedPrompts: optimization.totalGeneratedPrompts,
      totalEvaluations: optimization.totalEvaluations,
      processedCount,
    };
  }

  @Sse(':runId/events')
  events(@Param('runId') runId: string): Observable<MessageEvent> {
    return this.eventBus
      .addClient(runId)
      .pipe(map((event): MessageEvent => ({ data: { type: event.type, data: event.data } })));
  }

  @Get(':runId/result')
  async result(
    @Param('runId') runId: string,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
  ): Promise<OptimizationResultResponse> {
    const { optimization, prompts, pagination } = await this.getResult.execute({ runId, page, limit });

    return {
      runId: optimization.runId,
      status: optimization.status,
      bestPromptId: optimization.bestPromptId,
      metrics: optimization.metrics,
      prompts,
      pagination,
    };
  }
}

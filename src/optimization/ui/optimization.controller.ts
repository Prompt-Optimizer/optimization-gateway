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
  Headers,
} from '@nestjs/common';

import { GetResultHandler, GetStatusHandler, StartOptimizationHandler } from '../handlers';

import { StartOptimizationDto } from './dto';
import type { OptimizationResultResponse, OptimizationStatusResponse } from './dto';

@Controller('optimization')
export class OptimizationController {
  constructor(
    private readonly startOptimization: StartOptimizationHandler,
    private readonly getStatus: GetStatusHandler,
    private readonly getResult: GetResultHandler,
  ) {}

  @Post('start')
  @HttpCode(HttpStatus.CREATED)
  start(@Body() dto: StartOptimizationDto, @Headers('x-user-id') userId: string): Promise<{ runId: string }> {
    return this.startOptimization.execute({ ...dto, userId });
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

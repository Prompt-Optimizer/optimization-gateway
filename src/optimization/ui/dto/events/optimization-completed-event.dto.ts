import type { OptimizationCompletedEvent } from '@prompt-optimizer/common-lib/events';
import { IsIn, IsOptional, IsString } from 'class-validator';

import { BaseEventDto } from './base-event.dto';

export class OptimizationCompletedEventDto extends BaseEventDto implements OptimizationCompletedEvent {
  @IsIn(['completed', 'failed'])
  status: 'completed' | 'failed';

  @IsOptional()
  @IsString()
  error?: string;
}

import type { PromptEvaluatedEvent } from '@prompt-optimizer/common-lib/events';
import { Type } from 'class-transformer';
import { IsNumber, IsUUID, ValidateNested } from 'class-validator';

import { BaseEventDto } from './base-event.dto';
import { EventMetadataDto } from './event-metadata.dto';

export class PromptEvaluatedEventDto extends BaseEventDto implements PromptEvaluatedEvent {
  @IsUUID()
  testId: string;

  @IsUUID()
  promptId: string;

  @IsNumber()
  quality: number;

  @ValidateNested()
  @Type(() => EventMetadataDto)
  metadata: EventMetadataDto;
}

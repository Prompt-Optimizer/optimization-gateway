import type { PromptGeneratedEvent } from '@prompt-optimizer/common-lib/events';
import { Type } from 'class-transformer';
import { IsOptional, IsString, IsUUID, ValidateNested } from 'class-validator';

import { EvaluationConfigDto } from '@app/optimization/ui/dto';

import { BaseEventDto } from './base-event.dto';
import { EventMetadataDto } from './event-metadata.dto';

export class PromptGeneratedEventDto extends BaseEventDto implements PromptGeneratedEvent {
  @IsUUID()
  testId: string;

  @IsUUID()
  promptId: string;

  @IsString()
  generatedPrompt: string;

  @IsString()
  model: string;

  @ValidateNested()
  @Type(() => EvaluationConfigDto)
  evaluation: EvaluationConfigDto;

  @ValidateNested()
  @Type(() => EventMetadataDto)
  metadata: EventMetadataDto;

  @IsOptional()
  @IsString()
  evaluationModel?: string;
}

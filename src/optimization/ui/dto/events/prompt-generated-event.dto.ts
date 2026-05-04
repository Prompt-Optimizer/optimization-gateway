import { AiProvider } from '@prompt-optimizer/common-lib/enums';
import type { PromptGeneratedEvent } from '@prompt-optimizer/common-lib/events';
import { Type } from 'class-transformer';
import { IsEnum, IsString, IsUUID, ValidateNested } from 'class-validator';

import { EvaluationConfigDto } from '@app/optimization/ui/dto';

import { BaseEventDto } from './base-event.dto';
import { EventMetadataDto } from './event-metadata.dto';

export class PromptGeneratedEventDto extends BaseEventDto implements PromptGeneratedEvent {
  @IsUUID()
  promptId: string;

  @IsString()
  generatedPrompt: string;

  @IsEnum(AiProvider)
  provider: AiProvider;

  @IsString()
  model: string;

  @ValidateNested()
  @Type(() => EvaluationConfigDto)
  evaluation: EvaluationConfigDto;

  @ValidateNested()
  @Type(() => EventMetadataDto)
  metadata: EventMetadataDto;
}

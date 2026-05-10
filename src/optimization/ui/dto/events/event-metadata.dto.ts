import type { EventMetadata } from '@prompt-optimizer/common-lib/events';
import { Type } from 'class-transformer';
import { IsNumber, ValidateNested } from 'class-validator';

class TokenUsageDto {
  @IsNumber()
  input: number;

  @IsNumber()
  output: number;

  @IsNumber()
  cachedInput: number;
}

export class EventMetadataDto implements EventMetadata {
  @ValidateNested()
  @Type(() => TokenUsageDto)
  tokenUsage: TokenUsageDto;

  @IsNumber()
  cost: number;

  @IsNumber()
  executionTimeMs: number;
}

import { AiProvider } from '@prompt-optimizer/common-lib/enums';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';

import { OptimizationCriterionDto } from '@app/optimization/ui/dto';

import { WeightsSumToOne } from '../../validators';

import { EvaluationConfigDto } from './evaluation-config.dto';

export class StartOptimizationDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(20)
  inputPrompt: string;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @IsEnum(AiProvider, { each: true })
  providers?: AiProvider[];

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OptimizationCriterionDto)
  @WeightsSumToOne()
  optimizationCriteria: OptimizationCriterionDto[];

  @ValidateNested()
  @Type(() => EvaluationConfigDto)
  evaluation: EvaluationConfigDto;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(10)
  promptsPerProvider?: number;
}

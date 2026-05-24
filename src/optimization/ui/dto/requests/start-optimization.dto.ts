import { SUPPORTED_MODEL_IDS } from '@prompt-optimizer/common-lib/models';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsDefined,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
  MinLength,
  ValidateIf,
  ValidateNested,
} from 'class-validator';

import { OptimizationCriterionDto } from '@app/optimization/ui/dto';

import { ExclusiveFields, WeightsSumToOne } from '../../validators';

import { EvaluationConfigDto } from './evaluation-config.dto';

export class StartOptimizationDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MinLength(20)
  inputPrompt?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(20)
  totalPrompts?: number;

  @ValidateIf((o: StartOptimizationDto) => o.evaluationModels === null)
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(10)
  testsPerPrompt?: number;

  @ValidateIf((o: StartOptimizationDto) => o.testsPerPrompt === null)
  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @IsIn(SUPPORTED_MODEL_IDS, { each: true })
  evaluationModels?: string[];

  @ExclusiveFields('testsPerPrompt', 'evaluationModels')
  protected readonly _evaluationCheck?: never;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OptimizationCriterionDto)
  @WeightsSumToOne()
  optimizationCriteria: OptimizationCriterionDto[];

  @IsDefined()
  @ValidateNested()
  @Type(() => EvaluationConfigDto)
  evaluation: EvaluationConfigDto;
}

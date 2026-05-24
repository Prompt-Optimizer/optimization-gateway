import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { EvaluationType, OptimizationStatus, OptimizationType } from '@prompt-optimizer/common-lib/enums';
import { HydratedDocument, Schema as MongooseSchema } from 'mongoose';

@Schema({ _id: false })
export class OptimizationCriterionSchema {
  @Prop({ required: true, enum: OptimizationType })
  type: OptimizationType;

  @Prop({ required: true })
  weight: number;
}

@Schema({ _id: false })
export class EvaluationConfigSchema {
  @Prop({ required: true, enum: EvaluationType })
  type: EvaluationType;

  @Prop({ type: MongooseSchema.Types.Mixed })
  rules?: Record<string, unknown>;

  @Prop()
  description?: string;

  @Prop()
  expectedOutput?: string;
}

@Schema({ _id: false })
export class RunMetrics {
  @Prop({ required: true })
  totalCost: number;

  @Prop({ required: true })
  totalDurationMs: number;

  @Prop()
  totalTokens?: number;
}

@Schema({ _id: false })
export class RankingEntry {
  @Prop({ required: true })
  promptId: string;

  @Prop({ required: true })
  score: number;
}

@Schema({
  collection: 'optimizations',
  timestamps: {
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  },
})
export class Optimization {
  @Prop({ required: true, unique: true })
  runId: string;

  @Prop({ required: true })
  userId: string;

  @Prop({ required: true, enum: OptimizationStatus, default: OptimizationStatus.PENDING })
  status: OptimizationStatus;

  @Prop()
  inputPrompt?: string;

  @Prop({ required: true })
  totalGeneratedPrompts: number;

  @Prop({ required: true })
  totalEvaluations: number;

  @Prop({ type: [OptimizationCriterionSchema], required: true })
  optimizationCriteria: OptimizationCriterionSchema[];

  @Prop({ type: EvaluationConfigSchema, required: true })
  evaluation: EvaluationConfigSchema;

  @Prop()
  bestPromptId?: string;

  @Prop({ type: RunMetrics })
  metrics?: RunMetrics;

  @Prop({ type: [RankingEntry] })
  rankings?: RankingEntry[];

  @Prop()
  error?: string;
}

export type OptimizationDocument = HydratedDocument<Optimization>;
export const OptimizationSchema = SchemaFactory.createForClass(Optimization);

OptimizationSchema.index({ user_id: 1, run_id: 1 }, { unique: true });

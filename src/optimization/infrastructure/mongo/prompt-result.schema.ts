import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { AiProvider } from '@prompt-optimizer/common-lib/enums';
import { HydratedDocument } from 'mongoose';

@Schema({ _id: false })
export class TokenUsage {
  @Prop({ required: true })
  input: number;

  @Prop({ required: true })
  output: number;

  @Prop({ required: true, default: 0, name: 'cached_input' })
  cachedInput: number;
}

@Schema({ _id: false })
export class PhaseMetrics {
  @Prop({ type: TokenUsage, required: true, name: 'token_usage' })
  tokenUsage: TokenUsage;

  @Prop({ required: true })
  cost: number;

  @Prop({ required: true, name: 'execution_time' })
  executionTime: number;

  @Prop({ required: true })
  quality: number;
}

@Schema({
  collection: 'prompt_results',
  timestamps: {
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  },
})
export class PromptResult {
  @Prop({ required: true, unique: true, index: true, name: 'prompt_id' })
  promptId: string;

  @Prop({ required: true, index: true, name: 'run_id' })
  runId: string;

  @Prop({ required: true, name: 'user_id' })
  userId: string;

  @Prop({ required: true, name: 'generated_prompt' })
  generatedPrompt: string;

  @Prop({ required: true, enum: AiProvider })
  provider: AiProvider;

  @Prop({ required: true })
  model: string;

  @Prop({ type: PhaseMetrics, required: true })
  generation: PhaseMetrics;

  @Prop({ name: 'actual_output' })
  actualOutput?: string;

  @Prop()
  score?: number;

  @Prop({ type: PhaseMetrics })
  evaluation?: PhaseMetrics;
}

export type PromptResultDocument = HydratedDocument<PromptResult>;
export const PromptResultSchema = SchemaFactory.createForClass(PromptResult);

PromptResultSchema.index({ runId: 1, score: -1 });

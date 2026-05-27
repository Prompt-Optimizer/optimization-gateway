import { z } from 'zod';

export const ENV = Symbol('ENV');

const exchangeType = z.enum(['direct', 'topic', 'fanout', 'headers']).default('direct');
const queueType = z.enum(['classic', 'quorum', 'stream']).default('quorum');

export const envSchema = z.object({
  PORT: z.coerce.number().int().min(0).max(65535).default(3000),
  NODE_ENV: z.string().default('development'),
  MONGO_URI: z.string(),
  CORS_ORIGIN: z.string().default('*'),

  // prompts config
  DEFAULT_TOTAL_PROMPTS: z.coerce.number().int().min(1),
  DEFAULT_TESTS_PER_PROMPT: z.coerce.number().int().min(1),

  // auth service
  AUTH_SERVICE_URL: z.url(),

  // shared RMQ (notification)
  RMQ_SHARED_URL: z.url(),
  RMQ_NOTIFICATION_EXCHANGE_NAME: z.string(),
  RMQ_NOTIFICATION_EXCHANGE_TYPE: exchangeType.default('topic'),

  // optimization gateway
  RMQ_OPTIMIZATION_URL: z.url(),
  RMQ_OPTIMIZATION_EXCHANGE_NAME: z.string(),
  RMQ_OPTIMIZATION_EXCHANGE_TYPE: exchangeType,

  // prompt generation
  RMQ_PROMPT_GENERATION_URL: z.url(),
  RMQ_PROMPT_GENERATION_EXCHANGE_NAME: z.string(),
  RMQ_PROMPT_GENERATION_EXCHANGE_TYPE: exchangeType,
  RMQ_PROMPT_GENERATION_QUEUE_NAME: z.string(),
  RMQ_PROMPT_GENERATION_QUEUE_TYPE: queueType,

  // prompt evaluation
  RMQ_PROMPT_EVALUATION_URL: z.url(),
  RMQ_PROMPT_EVALUATION_EXCHANGE_NAME: z.string(),
  RMQ_PROMPT_EVALUATION_EXCHANGE_TYPE: exchangeType,
  RMQ_PROMPT_EVALUATION_QUEUE_NAME: z.string(),
  RMQ_PROMPT_EVALUATION_QUEUE_TYPE: queueType,

  // aggregator
  RMQ_AGGREGATOR_URL: z.url(),
  RMQ_AGGREGATOR_EXCHANGE_NAME: z.string(),
  RMQ_AGGREGATOR_EXCHANGE_TYPE: exchangeType,
  RMQ_AGGREGATOR_QUEUE_NAME: z.string(),
  RMQ_AGGREGATOR_QUEUE_TYPE: queueType,
});

export type Env = z.infer<typeof envSchema>;

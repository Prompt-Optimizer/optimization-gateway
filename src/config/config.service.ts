import { Inject, Injectable } from '@nestjs/common';

import { ENV, type Env } from './env.schema';

@Injectable()
export class ConfigService {
  constructor(@Inject(ENV) private readonly env: Env) {}

  get port() {
    return this.env.PORT;
  }

  get mongo() {
    return {
      uri: this.env.MONGO_URI,
    };
  }

  get rmq() {
    return {
      optimizationGateway: {
        url: this.env.RMQ_OPTIMIZATION_URL,
        exchange: {
          name: this.env.RMQ_OPTIMIZATION_EXCHANGE_NAME,
          type: this.env.RMQ_OPTIMIZATION_EXCHANGE_TYPE,
        },
      },
      promptGeneration: {
        url: this.env.RMQ_PROMPT_GENERATION_URL,
        exchange: {
          name: this.env.RMQ_PROMPT_GENERATION_EXCHANGE_NAME,
          type: this.env.RMQ_PROMPT_GENERATION_EXCHANGE_TYPE,
        },
        queue: {
          name: this.env.RMQ_PROMPT_GENERATION_QUEUE_NAME,
          type: this.env.RMQ_PROMPT_GENERATION_QUEUE_TYPE,
        },
      },
      promptEvaluation: {
        url: this.env.RMQ_PROMPT_EVALUATION_URL,
        exchange: {
          name: this.env.RMQ_PROMPT_EVALUATION_EXCHANGE_NAME,
          type: this.env.RMQ_PROMPT_EVALUATION_EXCHANGE_TYPE,
        },
        queue: {
          name: this.env.RMQ_PROMPT_EVALUATION_QUEUE_NAME,
          type: this.env.RMQ_PROMPT_EVALUATION_QUEUE_TYPE,
        },
      },
      aggregator: {
        url: this.env.RMQ_AGGREGATOR_URL,
        exchange: {
          name: this.env.RMQ_AGGREGATOR_EXCHANGE_NAME,
          type: this.env.RMQ_AGGREGATOR_EXCHANGE_TYPE,
        },
        queue: {
          name: this.env.RMQ_AGGREGATOR_QUEUE_NAME,
          type: this.env.RMQ_AGGREGATOR_QUEUE_TYPE,
        },
      },
    };
  }

  get promptsConfig() {
    return {
      totalPrompts: this.env.DEFAULT_TOTAL_PROMPTS,
      testsPerPrompt: this.env.DEFAULT_TESTS_PER_PROMPT,
    };
  }

  get authService() {
    return {
      url: this.env.AUTH_SERVICE_URL,
    };
  }

  get notification() {
    return {
      url: this.env.RMQ_SHARED_URL,
      exchange: {
        name: this.env.RMQ_NOTIFICATION_EXCHANGE_NAME,
        type: this.env.RMQ_NOTIFICATION_EXCHANGE_TYPE,
      },
    };
  }

  get cors() {
    return {
      origin: this.env.CORS_ORIGIN,
    };
  }
}

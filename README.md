# optimization-gateway

Main API gateway for the prompt-optimizer platform. Exposes a REST API to the frontend, orchestrates the generate → evaluate → aggregate pipeline via RabbitMQ events, persists optimization state in MongoDB, and streams real-time progress to clients via SSE.

## Stack

- NestJS + Fastify
- MongoDB (optimization runs, prompt results)
- RabbitMQ `optimization-rabbitmq`:
  - Publishes: `ex.prompt-optimization.events`
  - Consumes: `ex.prompt-generation.events`, `ex.prompt-evaluation.events`, `ex.optimization-aggregator.events`
- RabbitMQ `shared-rabbitmq`: publishes to `ex.notification`
- Auth service (HTTP — token validation)

## Setup

```bash
cp .env.dist .env
# fill in MONGO_URI, AUTH_SERVICE_URL, CORS_ORIGIN, RMQ URLs, AI API keys
npm install
```

Start infrastructure first:

```bash
cd ../local-infra && docker compose up -d
```

## Run

```bash
npm run start:dev   # development
npm run start:prod  # production
```

Listens on `PORT` (default **3000**).

## Key env vars

| Variable | Description |
|---|---|
| `PORT` | HTTP port (default `3000`) |
| `MONGO_URI` | MongoDB connection string |
| `CORS_ORIGIN` | Allowed frontend origin (e.g. `http://localhost:8080`) |
| `AUTH_SERVICE_URL` | Auth service base URL (e.g. `http://localhost:3001`) |
| `DEFAULT_TOTAL_PROMPTS` | Number of variants to generate per run (default `3`) |
| `DEFAULT_TESTS_PER_PROMPT` | Test cases per variant (default `1`) |
| `RMQ_OPTIMIZATION_URL` | `amqp://admin:password@localhost:5672` |
| `RMQ_SHARED_URL` | `amqp://admin:password@localhost:5673` |

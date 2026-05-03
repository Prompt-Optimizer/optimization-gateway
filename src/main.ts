import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { FastifyAdapter } from '@nestjs/platform-fastify';
import { IoAdapter } from '@nestjs/platform-socket.io';

import { AppModule } from './app.module.js';
import { ConfigService } from './config/config.service.js';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, new FastifyAdapter());

  const configService = app.get(ConfigService);
  const { promptGeneration, promptEvaluation, aggregator } = configService.rmq;

  app.enableCors({ origin: configService.cors.origin, credentials: true });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.useWebSocketAdapter(new IoAdapter(app));

  app.connectMicroservice({
    transport: Transport.RMQ,
    options: {
      urls: [promptGeneration.url],
      queue: promptGeneration.queue.name,
      noAck: false,
      queueOptions: {
        durable: true,
        arguments: { 'x-queue-type': promptGeneration.queue.type },
      },
    },
  });

  app.connectMicroservice({
    transport: Transport.RMQ,
    options: {
      urls: [promptEvaluation.url],
      queue: promptEvaluation.queue.name,
      noAck: false,
      queueOptions: {
        durable: true,
        arguments: { 'x-queue-type': promptEvaluation.queue.type },
      },
    },
  });

  app.connectMicroservice({
    transport: Transport.RMQ,
    options: {
      urls: [aggregator.url],
      queue: aggregator.queue.name,
      noAck: false,
      queueOptions: {
        durable: true,
        arguments: { 'x-queue-type': aggregator.queue.type },
      },
    },
  });

  await app.startAllMicroservices();
  await app.listen(configService.port, '0.0.0.0');
}

bootstrap();

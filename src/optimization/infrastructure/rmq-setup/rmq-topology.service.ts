import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { type Channel, type ChannelModel, connect } from 'amqplib';

import { ConfigService } from '@app/config';

import { ROUTING_KEYS } from '../../constants';

@Injectable()
export class RmqTopologyService implements OnModuleInit {
  private readonly logger = new Logger(RmqTopologyService.name);

  constructor(private readonly configService: ConfigService) {}

  async onModuleInit(): Promise<void> {
    await this.assertConsumerTopology();
    this.logger.log('Consumer topology asserted');
  }

  private async assertConsumerTopology(): Promise<void> {
    const { promptGeneration, promptEvaluation, aggregator } = this.configService.rmq;

    const bindings = [
      {
        url: promptGeneration.url,
        exchange: promptGeneration.exchange,
        queue: promptGeneration.queue,
        routingKey: ROUTING_KEYS.PROMPT_GENERATED,
      },
      {
        url: promptEvaluation.url,
        exchange: promptEvaluation.exchange,
        queue: promptEvaluation.queue,
        routingKey: ROUTING_KEYS.PROMPT_EVALUATED,
      },
      {
        url: aggregator.url,
        exchange: aggregator.exchange,
        queue: aggregator.queue,
        routingKey: ROUTING_KEYS.OPTIMIZATION_COMPLETED,
      },
    ];

    const connectionByUrl = new Map<string, ChannelModel>();
    const channelByUrl = new Map<string, Channel>();

    try {
      for (const { url, exchange, queue, routingKey } of bindings) {
        if (!channelByUrl.has(url)) {
          const connection = await connect(url);
          connectionByUrl.set(url, connection);
          channelByUrl.set(url, await connection.createChannel());
        }

        const channel = channelByUrl.get(url)!;
        await channel.assertExchange(exchange.name, exchange.type, { durable: true });
        await channel.assertQueue(queue.name, { durable: true, arguments: { 'x-queue-type': queue.type } });
        await channel.bindQueue(queue.name, exchange.name, routingKey);
      }
    } finally {
      await Promise.allSettled([...channelByUrl.values()].map((ch) => ch.close()));
      await Promise.allSettled([...connectionByUrl.values()].map((conn) => conn.close()));
    }
  }
}

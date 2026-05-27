import { Injectable, Logger } from '@nestjs/common';
import type { OptimizationCompletedEvent } from '@prompt-optimizer/common-lib/events';

import { UserService } from '@app/user/services';

import { NotificationEventPublisher } from '../infrastructure';
import { EventBus, SSE_EVENT_TYPE } from '../services/sse';

@Injectable()
export class OptimizationCompletedHandler {
  private readonly logger = new Logger(OptimizationCompletedHandler.name);

  constructor(
    private readonly eventBus: EventBus,
    private readonly userService: UserService,
    private readonly notificationPublisher: NotificationEventPublisher,
  ) {}

  async execute(event: OptimizationCompletedEvent): Promise<void> {
    if (event.status === 'completed') {
      this.eventBus.emit(event.runId, {
        type: SSE_EVENT_TYPE.COMPLETED,
        data: { runId: event.runId },
      });
    } else {
      this.eventBus.emit(event.runId, {
        type: SSE_EVENT_TYPE.FAILED,
        data: { runId: event.runId, error: event.error ?? 'Unknown error' },
      });
    }

    this.eventBus.complete(event.runId);

    await this.sendNotification(event);
  }

  private async sendNotification(event: OptimizationCompletedEvent): Promise<void> {
    try {
      const userInfo = await this.userService.getUser(event.userId);

      if (!userInfo) {
        this.logger.warn(`Could not fetch user ${event.userId}, skipping notification`);
        return;
      }

      const base = {
        userId: event.userId,
        timestamp: new Date().toISOString(),
        recipient: { email: userInfo.email, name: userInfo.name },
      };

      if (event.status === 'completed') {
        this.notificationPublisher.publishOptimizationSuccess({
          ...base,
          runId: event.runId,
        });
      } else {
        this.notificationPublisher.publishOptimizationError({
          ...base,
          runId: event.runId,
          error: event.error ?? 'Unknown error',
        });
      }
    } catch (error) {
      this.logger.error(`Failed to send notification for ${event.runId}: ${(error as Error).message}`);
    }
  }
}

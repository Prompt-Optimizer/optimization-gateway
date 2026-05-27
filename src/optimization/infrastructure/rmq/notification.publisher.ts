import { Inject, Injectable } from '@nestjs/common';
import type {
  OptimizationSuccessEmailEvent,
  OptimizationErrorEmailEvent,
} from '@prompt-optimizer/common-lib/notification-events';
import { RmqPublisher } from '@prompt-optimizer/common-lib/rmq';

import { NOTIFICATION_ROUTING_KEYS } from './constants/notification-routing-keys';
import { NOTIFICATION_PUBLISHER } from './constants/rmq.tokens';

@Injectable()
export class NotificationEventPublisher {
  constructor(@Inject(NOTIFICATION_PUBLISHER) private readonly publisher: RmqPublisher) {}

  publishOptimizationSuccess(event: OptimizationSuccessEmailEvent): void {
    this.publisher.publish(NOTIFICATION_ROUTING_KEYS.EMAIL_OPTIMIZATION_SUCCESS, event);
  }

  publishOptimizationError(event: OptimizationErrorEmailEvent): void {
    this.publisher.publish(NOTIFICATION_ROUTING_KEYS.EMAIL_OPTIMIZATION_ERROR, event);
  }
}

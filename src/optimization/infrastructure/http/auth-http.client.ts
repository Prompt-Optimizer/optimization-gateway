import { Injectable, Logger } from '@nestjs/common';

import { ConfigService } from '@app/config';

import type { InternalUser } from './internal-user';

@Injectable()
export class AuthHttpClient {
  private readonly logger = new Logger(AuthHttpClient.name);
  private readonly baseUrl: string;

  constructor(config: ConfigService) {
    this.baseUrl = config.authService.url;
  }

  async getUser(userId: string): Promise<InternalUser | null> {
    try {
      const response = await fetch(`${this.baseUrl}/user/internal/${userId}`);

      if (!response.ok) {
        this.logger.warn(`Failed to fetch user ${userId}: ${response.status}`);
        return null;
      }

      return (await response.json()) as InternalUser;
    } catch (error) {
      this.logger.error(`Error fetching user ${userId}: ${(error as Error).message}`);
      return null;
    }
  }
}

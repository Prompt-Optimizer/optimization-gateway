import { Injectable, Logger } from '@nestjs/common';

import { AuthHttpClient, type InternalUser } from '@app/optimization/infrastructure/http';

import { UserRepository } from '../infrastructure';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(
    private readonly userRepository: UserRepository,
    private readonly authHttpClient: AuthHttpClient,
  ) {}

  async getUser(userId: string): Promise<InternalUser | null> {
    const cached = await this.userRepository.findByUserId(userId);
    if (cached) {
      return { email: cached.email, name: cached.name };
    }

    const userInfo = await this.authHttpClient.getUser(userId);
    if (!userInfo) {
      this.logger.warn(`User ${userId} not found in cache or auth service`);
      return null;
    }

    await this.userRepository.create(userId, userInfo.email, userInfo.name);

    return userInfo;
  }
}

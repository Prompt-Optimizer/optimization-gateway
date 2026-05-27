import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { User, type UserDocument } from './user.schema';

@Injectable()
export class UserRepository {
  constructor(@InjectModel(User.name) private readonly model: Model<UserDocument>) {}

  async findByUserId(userId: string): Promise<UserDocument | null> {
    return this.model.findOne({ user_id: userId }).exec();
  }

  async create(userId: string, email: string, name: string): Promise<UserDocument> {
    return this.model.create({ user_id: userId, email, name });
  }
}

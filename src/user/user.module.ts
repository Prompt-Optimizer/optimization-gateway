import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { AuthHttpClient } from '@app/optimization/infrastructure/http';

import { User, UserRepository, UserSchema } from './infrastructure';
import { UserService } from './services';

@Module({
  imports: [MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])],
  providers: [UserRepository, AuthHttpClient, UserService],
  exports: [UserService],
})
export class UserModule {}

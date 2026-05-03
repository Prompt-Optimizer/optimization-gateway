import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { ConfigModule } from './config/config.module.js';
import { ConfigService } from './config/config.service.js';
import { OptimizationModule } from './optimization/optimization.module.js';

@Module({
  imports: [
    ConfigModule,
    MongooseModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        uri: configService.mongo.uri,
      }),
      inject: [ConfigService],
    }),
    OptimizationModule,
  ],
})
export class AppModule {}

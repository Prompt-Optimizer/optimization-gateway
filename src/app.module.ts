import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { OptimizationModule } from '@app/optimization/optimization.module';

import { ConfigModule, ConfigService } from './config';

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

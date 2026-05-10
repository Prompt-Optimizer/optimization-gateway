import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { OptimizationModule } from '@app/optimization/optimization.module';

import { ConfigModule, ConfigService } from './config';
import { ModelsModule } from './models/models.module';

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
    ModelsModule,
  ],
})
export class AppModule {}

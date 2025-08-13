import { Module } from '@nestjs/common';
import { JokesService } from './jokes.service';
import { JokesController } from './jokes.controller';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ApiService } from '../../services/api.service';

@Module({
  imports: [
    HttpModule.registerAsync({
      imports: [ConfigModule], 
      useFactory: (configService: ConfigService) => ({
        baseURL: configService.get<string>('API_URL'),
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [JokesController],
  providers: [JokesService, ApiService],
})
export class JokesModule {}

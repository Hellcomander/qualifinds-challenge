import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoriesModule } from './modules/categories/categories.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JokesModule } from './modules/jokes/jokes.module';
import { HttpModule } from '@nestjs/axios';
import { ApiService } from './services/api.service';

@Module({
  imports: [
    CategoriesModule,
    ConfigModule.forRoot({ isGlobal: true }),
    HttpModule.registerAsync({
      imports: [ConfigModule], 
      useFactory: (configService: ConfigService) => ({
        baseURL: configService.get<string>('API_URL'),
      }),
      inject: [ConfigService],
    }),
    JokesModule,
  ],
  controllers: [AppController],
  providers: [AppService, ApiService],
})
export class AppModule {}

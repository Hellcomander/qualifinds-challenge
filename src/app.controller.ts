import { Controller, Get, NotFoundException, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('search')
  search(@Query('query') term: string) {
    return this.appService.search(term);
  }
}

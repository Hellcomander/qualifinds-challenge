import { Controller, Get, Param } from '@nestjs/common';
import { JokesService } from './jokes.service';

@Controller('jokes')
export class JokesController {
  constructor(private readonly jokesService: JokesService) {}

  @Get(':category')
  findOne(@Param('category') category: string) {
    return this.jokesService.findOne(category);
  }
}

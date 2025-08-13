import { Injectable } from '@nestjs/common';
import { ApiService } from './services/api.service';

@Injectable()
export class AppService {

  constructor(private readonly apiService: ApiService) {}
  
  async search(term: string) {
    return await this.apiService.searchTerm(term);
  }
}

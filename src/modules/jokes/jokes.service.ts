import { Injectable } from '@nestjs/common';
import { ApiService } from '../../services/api.service';

@Injectable()
export class JokesService {
    constructor(private readonly apiService: ApiService) {}
    
    async findOne(category: string) {
        return await this.apiService.getJoke(category);
    }
}



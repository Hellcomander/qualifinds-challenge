import { Injectable, NotFoundException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ApiService {
    constructor(private readonly httpService: HttpService) {}

    async getAllCategories(): Promise<any> {
        try {
            const response = await firstValueFrom(this.httpService.get('/jokes/categories'));
            return response.data;
        } catch (error) {
            return 'Endpoint not available'
        }
    }

    async getJoke(category: string): Promise<any> {
        try {
            const response = await firstValueFrom(this.httpService.get(`/jokes/random?category=${category}`));
            return response.data;
        } catch (error) {
            if (error.response && error.response.status === 404) {
                throw new NotFoundException(`Category '${category}' not found`);
            }

            return 'Endpoint not available'
        }
    }

    async searchTerm(term: string) {
        try {
            const response = await firstValueFrom(this.httpService.get(`/jokes/search?query=${term}`));
            return response.data;
        } catch (error) {
            if (error.response && error.response.status === 404) {
                throw new NotFoundException(`Term '${term}' not found`);
            }

            return 'Endpoint not available'
        }
    }
}

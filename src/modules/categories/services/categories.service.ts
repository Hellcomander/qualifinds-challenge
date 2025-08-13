import { Injectable } from '@nestjs/common';
import { UpdateCategoryDto } from '../dto/update-category.dto';
import { ApiService } from '../../../services/api.service';

@Injectable()
export class CategoriesService {

  constructor(private readonly apiService: ApiService) {}

  async findAll() {
    return await this.apiService.getAllCategories();
  }
}

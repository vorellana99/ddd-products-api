import { Inject, Injectable } from '@nestjs/common';
import {
  ICategoryRepository,
  CATEGORY_REPOSITORY,
} from '../../../domain/repositories/category.repository';
import { Category } from '../../../domain/entities/category.entity';
import { CategoryNotFoundException } from '../../../domain/exceptions/category-not-found.exception';

@Injectable()
export class GetCategoryUseCase {
  constructor(
    @Inject(CATEGORY_REPOSITORY)
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  async execute(id: string): Promise<Category> {
    const category = await this.categoryRepository.findById(id);

    if (!category || category.isDeleted()) {
      throw new CategoryNotFoundException(id);
    }

    return category;
  }
}

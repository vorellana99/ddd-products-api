import { Inject, Injectable } from '@nestjs/common';
import {
  ICategoryRepository,
  CATEGORY_REPOSITORY,
  PaginatedResult,
  PaginationOptions,
} from '../../../domain/repositories/category.repository';
import { Category } from '../../../domain/entities/category.entity';

@Injectable()
export class ListCategoriesUseCase {
  constructor(
    @Inject(CATEGORY_REPOSITORY)
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  async execute(pagination: PaginationOptions): Promise<PaginatedResult<Category>> {
    return this.categoryRepository.findAll(pagination);
  }
}

import { Inject, Injectable } from '@nestjs/common';
import {
  ICategoryRepository,
  CATEGORY_REPOSITORY,
} from '../../../domain/repositories/category.repository';
import { Category } from '../../../domain/entities/category.entity';
import { CategoryNotFoundException } from '../../../domain/exceptions/category-not-found.exception';

export interface UpdateCategoryCommand {
  id: string;
  name?: string;
  description?: string;
}

@Injectable()
export class UpdateCategoryUseCase {
  constructor(
    @Inject(CATEGORY_REPOSITORY)
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  async execute(command: UpdateCategoryCommand): Promise<Category> {
    const category = await this.categoryRepository.findById(command.id);

    if (!category || category.isDeleted()) {
      throw new CategoryNotFoundException(command.id);
    }

    category.update({
      name: command.name,
      description: command.description,
    });

    await this.categoryRepository.save(category);

    return category;
  }
}

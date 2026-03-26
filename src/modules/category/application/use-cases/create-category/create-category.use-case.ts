import { Inject, Injectable } from '@nestjs/common';
import {
  ICategoryRepository,
  CATEGORY_REPOSITORY,
} from '../../../domain/repositories/category.repository';
import { Category } from '../../../domain/entities/category.entity';
import { CategoryAlreadyExistsException } from '../../../domain/exceptions/category-already-exists.exception';

export interface CreateCategoryCommand {
  name: string;
  description?: string;
}

@Injectable()
export class CreateCategoryUseCase {
  constructor(
    @Inject(CATEGORY_REPOSITORY)
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  async execute(command: CreateCategoryCommand): Promise<Category> {
    const existing = await this.categoryRepository.findByName(command.name);
    if (existing) {
      throw new CategoryAlreadyExistsException(command.name);
    }

    const category = Category.create({
      name: command.name,
      description: command.description,
    });

    await this.categoryRepository.save(category);

    return category;
  }
}

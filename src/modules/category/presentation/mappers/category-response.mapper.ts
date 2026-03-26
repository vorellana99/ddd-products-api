import { Category } from '../../domain/entities/category.entity';
import { CategoryResponseDto } from '../dtos/category-response.dto';

export class CategoryResponseMapper {
  static toResponse(category: Category): CategoryResponseDto {
    return {
      id: category.id,
      name: category.name,
      description: category.description,
      isActive: category.isActive,
      createdAt: category.createdAt,
      updatedAt: category.updatedAt,
      deletedAt: category.deletedAt,
    };
  }
}

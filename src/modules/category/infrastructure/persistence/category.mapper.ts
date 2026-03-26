import { Category as PrismaCategory } from '@prisma/client';
import { Category } from '../../domain/entities/category.entity';

export class CategoryMapper {
  static toDomain(raw: PrismaCategory): Category {
    return Category.reconstitute({
      id: raw.id,
      name: raw.name,
      description: raw.description,
      isActive: raw.isActive,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
      deletedAt: raw.deletedAt,
    });
  }

  static toPersistence(category: Category) {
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

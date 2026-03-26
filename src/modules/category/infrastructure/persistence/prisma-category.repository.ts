import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/infrastructure/prisma/prisma.service';
import {
  ICategoryRepository,
  PaginatedResult,
  PaginationOptions,
} from '../../domain/repositories/category.repository';
import { Category } from '../../domain/entities/category.entity';
import { CategoryMapper } from './category.mapper';

@Injectable()
export class PrismaCategoryRepository implements ICategoryRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(category: Category): Promise<void> {
    const data = CategoryMapper.toPersistence(category);

    await this.prisma.category.upsert({
      where: { id: data.id },
      create: data,
      update: {
        name: data.name,
        description: data.description,
        isActive: data.isActive,
        updatedAt: data.updatedAt,
        deletedAt: data.deletedAt,
      },
    });
  }

  async findById(id: string): Promise<Category | null> {
    const raw = await this.prisma.category.findUnique({
      where: { id },
    });

    if (!raw) return null;

    return CategoryMapper.toDomain(raw);
  }

  async findByName(name: string): Promise<Category | null> {
    const raw = await this.prisma.category.findFirst({
      where: { name, deletedAt: null },
    });

    if (!raw) return null;

    return CategoryMapper.toDomain(raw);
  }

  async findAll(pagination: PaginationOptions): Promise<PaginatedResult<Category>> {
    const where = { deletedAt: null };

    const [total, raws] = await Promise.all([
      this.prisma.category.count({ where }),
      this.prisma.category.findMany({
        where,
        skip: pagination.offset,
        take: pagination.limit,
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return {
      data: raws.map(CategoryMapper.toDomain),
      total,
      limit: pagination.limit,
      offset: pagination.offset,
    };
  }
}

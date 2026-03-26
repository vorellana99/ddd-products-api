import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/infrastructure/prisma/prisma.service';
import {
  IProductRepository,
  PaginatedResult,
  PaginationOptions,
} from '../../domain/repositories/product.repository';
import { Product } from '../../domain/aggregates/product.aggregate';
import { ProductId } from '../../domain/value-objects/product-id.vo';
import { Sku } from '../../domain/value-objects/sku.vo';
import { ProductMapper } from './product.mapper';

@Injectable()
export class PrismaProductRepository implements IProductRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(product: Product): Promise<void> {
    const data = ProductMapper.toPersistence(product);

    await this.prisma.product.upsert({
      where: { id: data.id },
      create: data,
      update: {
        name: data.name,
        description: data.description,
        priceAmount: data.priceAmount,
        currency: data.currency,
        stock: data.stock,
        category: data.category,
        status: data.status,
        images: data.images,
        updatedAt: data.updatedAt,
        deletedAt: data.deletedAt,
      },
    });
  }

  async findById(id: ProductId): Promise<Product | null> {
    const raw = await this.prisma.product.findUnique({
      where: { id: id.value },
    });

    if (!raw) return null;

    return ProductMapper.toDomain(raw);
  }

  async findBySku(sku: Sku): Promise<Product | null> {
    const raw = await this.prisma.product.findFirst({
      where: { sku: sku.value, deletedAt: null },
    });

    if (!raw) return null;

    return ProductMapper.toDomain(raw);
  }

  async findAll(pagination: PaginationOptions): Promise<PaginatedResult<Product>> {
    const where = { deletedAt: null };

    const [total, raws] = await Promise.all([
      this.prisma.product.count({ where }),
      this.prisma.product.findMany({
        where,
        skip: pagination.offset,
        take: pagination.limit,
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return {
      data: raws.map(ProductMapper.toDomain),
      total,
      limit: pagination.limit,
      offset: pagination.offset,
    };
  }

  async exists(id: ProductId): Promise<boolean> {
    const count = await this.prisma.product.count({
      where: { id: id.value, deletedAt: null },
    });
    return count > 0;
  }
}

import { Inject, Injectable } from '@nestjs/common';
import {
  IProductRepository,
  PaginatedResult,
  PRODUCT_REPOSITORY,
} from '../../../domain/repositories/product.repository';
import { Product } from '../../../domain/aggregates/product.aggregate';

export interface ListProductsQuery {
  limit: number;
  offset: number;
}

@Injectable()
export class ListProductsUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: IProductRepository,
  ) {}

  async execute(query: ListProductsQuery): Promise<PaginatedResult<Product>> {
    return this.productRepository.findAll({
      limit: query.limit,
      offset: query.offset,
    });
  }
}

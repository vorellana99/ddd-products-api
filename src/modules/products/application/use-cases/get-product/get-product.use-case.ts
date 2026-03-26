import { Inject, Injectable } from '@nestjs/common';
import {
  IProductRepository,
  PRODUCT_REPOSITORY,
} from '../../../domain/repositories/product.repository';
import { Product } from '../../../domain/aggregates/product.aggregate';
import { ProductId } from '../../../domain/value-objects/product-id.vo';
import { ProductNotFoundException } from '../../../domain/exceptions/product-not-found.exception';

@Injectable()
export class GetProductUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: IProductRepository,
  ) {}

  async execute(id: string): Promise<Product> {
    const productId = ProductId.create(id);
    const product = await this.productRepository.findById(productId);

    if (!product || product.isDeleted()) {
      throw new ProductNotFoundException(id);
    }

    return product;
  }
}

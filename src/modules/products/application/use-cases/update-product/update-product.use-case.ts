import { Inject, Injectable } from '@nestjs/common';
import {
  IProductRepository,
  PRODUCT_REPOSITORY,
} from '../../../domain/repositories/product.repository';
import { Product } from '../../../domain/aggregates/product.aggregate';
import { ProductId } from '../../../domain/value-objects/product-id.vo';
import { ProductName } from '../../../domain/value-objects/product-name.vo';
import { ProductDescription } from '../../../domain/value-objects/product-description.vo';
import { Money } from '../../../domain/value-objects/money.vo';
import { Stock } from '../../../domain/value-objects/stock.vo';
import { ProductCategory } from '../../../domain/value-objects/product-category.vo';
import { ProductImage } from '../../../domain/value-objects/product-image.vo';
import { ProductNotFoundException } from '../../../domain/exceptions/product-not-found.exception';

export interface UpdateProductCommand {
  id: string;
  name?: string;
  description?: string;
  price?: { amount: number; currency: string };
  stock?: number;
  category?: string;
  images?: { url: string; altText: string }[];
}

@Injectable()
export class UpdateProductUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: IProductRepository,
  ) {}

  async execute(command: UpdateProductCommand): Promise<Product> {
    const productId = ProductId.create(command.id);
    const product = await this.productRepository.findById(productId);

    if (!product || product.isDeleted()) {
      throw new ProductNotFoundException(command.id);
    }

    product.update({
      ...(command.name !== undefined && {
        name: ProductName.create(command.name),
      }),
      ...(command.description !== undefined && {
        description: ProductDescription.create(command.description),
      }),
      ...(command.price !== undefined && {
        price: Money.create(command.price.amount, command.price.currency),
      }),
      ...(command.stock !== undefined && {
        stock: Stock.create(command.stock),
      }),
      ...(command.category !== undefined && {
        category: ProductCategory.create(command.category),
      }),
      ...(command.images !== undefined && {
        images: command.images.map((img) =>
          ProductImage.create(img.url, img.altText),
        ),
      }),
    });

    await this.productRepository.save(product);
    return product;
  }
}

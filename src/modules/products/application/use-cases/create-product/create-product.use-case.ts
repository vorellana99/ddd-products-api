import { Inject, Injectable } from '@nestjs/common';
import {
  IProductRepository,
  PRODUCT_REPOSITORY,
} from '../../../domain/repositories/product.repository';
import { Product } from '../../../domain/aggregates/product.aggregate';
import { ProductName } from '../../../domain/value-objects/product-name.vo';
import { ProductDescription } from '../../../domain/value-objects/product-description.vo';
import { Money } from '../../../domain/value-objects/money.vo';
import { Stock } from '../../../domain/value-objects/stock.vo';
import { Sku } from '../../../domain/value-objects/sku.vo';
import { ProductCategory } from '../../../domain/value-objects/product-category.vo';
import { ProductImage } from '../../../domain/value-objects/product-image.vo';
import { ProductAlreadyExistsException } from '../../../domain/exceptions/product-already-exists.exception';

export interface CreateProductCommand {
  name: string;
  description: string;
  price: { amount: number; currency: string };
  stock: number;
  sku: string;
  category: string;
  images: { url: string; altText: string }[];
}

@Injectable()
export class CreateProductUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: IProductRepository,
  ) {}

  async execute(command: CreateProductCommand): Promise<Product> {
    const sku = Sku.create(command.sku);

    const existing = await this.productRepository.findBySku(sku);
    if (existing) {
      throw new ProductAlreadyExistsException(command.sku);
    }

    const product = Product.create({
      name: ProductName.create(command.name),
      description: ProductDescription.create(command.description),
      price: Money.create(command.price.amount, command.price.currency),
      stock: Stock.create(command.stock),
      sku,
      category: ProductCategory.create(command.category),
      images: command.images.map((img) =>
        ProductImage.create(img.url, img.altText),
      ),
    });

    await this.productRepository.save(product);

    return product;
  }
}

import { Product as PrismaProduct } from '@prisma/client';
import { Product } from '../../domain/aggregates/product.aggregate';
import { ProductId } from '../../domain/value-objects/product-id.vo';
import { ProductName } from '../../domain/value-objects/product-name.vo';
import { ProductDescription } from '../../domain/value-objects/product-description.vo';
import { Money } from '../../domain/value-objects/money.vo';
import { Stock } from '../../domain/value-objects/stock.vo';
import { Sku } from '../../domain/value-objects/sku.vo';
import { ProductCategory } from '../../domain/value-objects/product-category.vo';
import { ProductStatus } from '../../domain/value-objects/product-status.vo';
import { ProductImage } from '../../domain/value-objects/product-image.vo';

interface RawImage {
  url: string;
  altText: string;
}

export class ProductMapper {
  static toDomain(raw: PrismaProduct): Product {
    const images = (raw.images as RawImage[]).map((img) =>
      ProductImage.create(img.url, img.altText),
    );

    return Product.reconstitute({
      id: ProductId.create(raw.id),
      name: ProductName.create(raw.name),
      description: ProductDescription.create(raw.description),
      price: Money.create(Number(raw.priceAmount), raw.currency),
      stock: Stock.create(raw.stock),
      sku: Sku.create(raw.sku),
      category: ProductCategory.create(raw.category),
      status: ProductStatus.create(raw.status),
      images,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
      deletedAt: raw.deletedAt,
    });
  }

  static toPersistence(product: Product): Omit<PrismaProduct, never> {
    return {
      id: product.id.value,
      name: product.name.value,
      description: product.description.value,
      priceAmount: product.price.amount as unknown as PrismaProduct['priceAmount'],
      currency: product.price.currency,
      stock: product.stock.value,
      sku: product.sku.value,
      category: product.category.value as PrismaProduct['category'],
      status: product.status.value as PrismaProduct['status'],
      images: product.images.map((img) => ({
        url: img.url,
        altText: img.altText,
      })),
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
      deletedAt: product.deletedAt,
    };
  }
}

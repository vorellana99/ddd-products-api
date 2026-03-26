import { Product } from '../../domain/aggregates/product.aggregate';
import { ProductResponseDto } from '../dtos/product-response.dto';

export class ProductResponseMapper {
  static toResponse(product: Product): ProductResponseDto {
    return {
      id: product.id.value,
      name: product.name.value,
      description: product.description.value,
      price: {
        amount: product.price.amount,
        currency: product.price.currency,
      },
      stock: product.stock.value,
      sku: product.sku.value,
      category: product.category.value,
      status: product.status.value,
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

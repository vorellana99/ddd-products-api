import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { FIELD } from '../docs/product-api.examples';

export class MoneyResponseDto {
  @ApiProperty({ ...FIELD.priceAmount })
  amount: number;

  @ApiProperty({ ...FIELD.priceCurrency })
  currency: string;
}

export class ProductImageResponseDto {
  @ApiProperty({ ...FIELD.imageUrl })
  url: string;

  @ApiProperty({ ...FIELD.imageAltText })
  altText: string;
}

export class ProductResponseDto {
  @ApiProperty({ ...FIELD.id })
  id: string;

  @ApiProperty({ ...FIELD.name })
  name: string;

  @ApiProperty({ ...FIELD.description })
  description: string;

  @ApiProperty({ ...FIELD.priceObject, type: MoneyResponseDto })
  price: MoneyResponseDto;

  @ApiProperty({ ...FIELD.stock })
  stock: number;

  @ApiProperty({ ...FIELD.sku })
  sku: string;

  @ApiProperty({ ...FIELD.category })
  category: string;

  @ApiProperty({ ...FIELD.status })
  status: string;

  @ApiProperty({ ...FIELD.images, type: [ProductImageResponseDto] })
  images: ProductImageResponseDto[];

  @ApiProperty({ ...FIELD.createdAt })
  createdAt: Date;

  @ApiProperty({ ...FIELD.updatedAt })
  updatedAt: Date;

  @ApiPropertyOptional({ ...FIELD.deletedAt })
  deletedAt: Date | null;
}

export class PaginatedProductsResponseDto {
  @ApiProperty({ type: [ProductResponseDto] })
  data: ProductResponseDto[];

  @ApiProperty({ ...FIELD.total })
  total: number;

  @ApiProperty({ ...FIELD.limit })
  limit: number;

  @ApiProperty({ ...FIELD.offset })
  offset: number;
}

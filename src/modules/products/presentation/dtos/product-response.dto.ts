export class MoneyResponseDto {
  amount: number;
  currency: string;
}

export class ProductImageResponseDto {
  url: string;
  altText: string;
}

export class ProductResponseDto {
  id: string;
  name: string;
  description: string;
  price: MoneyResponseDto;
  stock: number;
  sku: string;
  category: string;
  status: string;
  images: ProductImageResponseDto[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export class PaginatedProductsResponseDto {
  data: ProductResponseDto[];
  total: number;
  limit: number;
  offset: number;
}

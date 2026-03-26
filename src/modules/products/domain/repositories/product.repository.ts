import { Product } from '../aggregates/product.aggregate';
import { ProductId } from '../value-objects/product-id.vo';
import { Sku } from '../value-objects/sku.vo';

export interface PaginationOptions {
  limit: number;
  offset: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  limit: number;
  offset: number;
}

export interface IProductRepository {
  save(product: Product): Promise<void>;
  findById(id: ProductId): Promise<Product | null>;
  findBySku(sku: Sku): Promise<Product | null>;
  findAll(pagination: PaginationOptions): Promise<PaginatedResult<Product>>;
  exists(id: ProductId): Promise<boolean>;
}

export const PRODUCT_REPOSITORY = Symbol('IProductRepository');

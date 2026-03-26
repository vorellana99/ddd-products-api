import { Category } from '../entities/category.entity';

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

export interface ICategoryRepository {
  save(category: Category): Promise<void>;
  findById(id: string): Promise<Category | null>;
  findByName(name: string): Promise<Category | null>;
  findAll(pagination: PaginationOptions): Promise<PaginatedResult<Category>>;
}

export const CATEGORY_REPOSITORY = Symbol('ICategoryRepository');

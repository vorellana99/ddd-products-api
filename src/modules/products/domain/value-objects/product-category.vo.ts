import { ValueObject } from '@shared/domain/value-object.base';

export enum ProductCategoryEnum {
  ELECTRONICS = 'ELECTRONICS',
  CLOTHING = 'CLOTHING',
  FOOD = 'FOOD',
  BOOKS = 'BOOKS',
  SPORTS = 'SPORTS',
  HOME = 'HOME',
  OTHER = 'OTHER',
}

export class ProductCategory extends ValueObject<ProductCategoryEnum> {
  protected validate(value: ProductCategoryEnum): void {
    if (!Object.values(ProductCategoryEnum).includes(value)) {
      throw new Error(
        `Invalid product category: "${value}". Valid values: ${Object.values(ProductCategoryEnum).join(', ')}`,
      );
    }
  }

  static create(value: string): ProductCategory {
    return new ProductCategory(value as ProductCategoryEnum);
  }
}

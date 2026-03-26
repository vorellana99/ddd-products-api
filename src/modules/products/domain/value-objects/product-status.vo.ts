import { ValueObject } from '@shared/domain/value-object.base';

export enum ProductStatusEnum {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  DISCONTINUED = 'DISCONTINUED',
}

export class ProductStatus extends ValueObject<ProductStatusEnum> {
  protected validate(value: ProductStatusEnum): void {
    if (!Object.values(ProductStatusEnum).includes(value)) {
      throw new Error(
        `Invalid product status: "${value}". Valid values: ${Object.values(ProductStatusEnum).join(', ')}`,
      );
    }
  }

  isActive(): boolean {
    return this._value === ProductStatusEnum.ACTIVE;
  }

  isDiscontinued(): boolean {
    return this._value === ProductStatusEnum.DISCONTINUED;
  }

  static create(value: string): ProductStatus {
    return new ProductStatus(value as ProductStatusEnum);
  }
}

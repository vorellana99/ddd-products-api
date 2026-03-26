import { ValueObject } from '@shared/domain/value-object.base';

export class ProductName extends ValueObject<string> {
  private static readonly MIN_LENGTH = 2;
  private static readonly MAX_LENGTH = 100;

  protected validate(value: string): void {
    if (!value || value.trim().length < ProductName.MIN_LENGTH) {
      throw new Error(
        `ProductName must be at least ${ProductName.MIN_LENGTH} characters`,
      );
    }
    if (value.trim().length > ProductName.MAX_LENGTH) {
      throw new Error(
        `ProductName must be at most ${ProductName.MAX_LENGTH} characters`,
      );
    }
  }

  static create(value: string): ProductName {
    return new ProductName(value.trim());
  }
}

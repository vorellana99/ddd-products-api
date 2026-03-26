import { ValueObject } from '@shared/domain/value-object.base';

export class ProductDescription extends ValueObject<string> {
  private static readonly MAX_LENGTH = 1000;

  protected validate(value: string): void {
    if (value && value.length > ProductDescription.MAX_LENGTH) {
      throw new Error(
        `ProductDescription must be at most ${ProductDescription.MAX_LENGTH} characters`,
      );
    }
  }

  static create(value: string): ProductDescription {
    return new ProductDescription(value ?? '');
  }
}

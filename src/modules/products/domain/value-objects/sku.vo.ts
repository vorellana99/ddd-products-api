import { ValueObject } from '@shared/domain/value-object.base';

export class Sku extends ValueObject<string> {
  private static readonly SKU_REGEX = /^[A-Z0-9\-]{3,20}$/;

  protected validate(value: string): void {
    if (!value) {
      throw new Error('SKU is required');
    }
    if (!Sku.SKU_REGEX.test(value)) {
      throw new Error(
        'SKU must be 3-20 characters, uppercase alphanumeric and hyphens only (e.g. PROD-001)',
      );
    }
  }

  static create(value: string): Sku {
    return new Sku(value.toUpperCase().trim());
  }
}

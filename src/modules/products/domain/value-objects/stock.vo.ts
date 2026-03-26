import { ValueObject } from '@shared/domain/value-object.base';

export class Stock extends ValueObject<number> {
  protected validate(value: number): void {
    if (value === undefined || value === null) {
      throw new Error('Stock value is required');
    }
    if (!Number.isInteger(value)) {
      throw new Error('Stock must be an integer');
    }
    if (value < 0) {
      throw new Error('Stock cannot be negative');
    }
  }

  isAvailable(): boolean {
    return this._value > 0;
  }

  static create(value: number): Stock {
    return new Stock(value);
  }
}

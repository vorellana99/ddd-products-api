import { v4 as uuidv4, validate as uuidValidate } from 'uuid';
import { ValueObject } from '@shared/domain/value-object.base';

export class ProductId extends ValueObject<string> {
  protected validate(value: string): void {
    if (!uuidValidate(value)) {
      throw new Error(`ProductId must be a valid UUID, received: "${value}"`);
    }
  }

  static generate(): ProductId {
    return new ProductId(uuidv4());
  }

  static create(value: string): ProductId {
    return new ProductId(value);
  }
}

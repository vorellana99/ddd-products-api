import { DomainConflictException } from '@shared/domain/exceptions/conflict.exception';

export class ProductAlreadyExistsException extends DomainConflictException {
  constructor(sku: string) {
    super(`Product with SKU "${sku}" already exists`);
  }
}

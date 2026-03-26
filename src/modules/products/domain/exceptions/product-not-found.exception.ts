import { DomainNotFoundException } from '@shared/domain/exceptions/not-found.exception';

export class ProductNotFoundException extends DomainNotFoundException {
  constructor(id: string) {
    super(`Product with id "${id}" not found`);
  }
}

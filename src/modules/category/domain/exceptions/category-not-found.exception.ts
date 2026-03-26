import { DomainNotFoundException } from '@shared/domain/exceptions/not-found.exception';

export class CategoryNotFoundException extends DomainNotFoundException {
  constructor(id: string) {
    super(`Category with id "${id}" not found`);
  }
}

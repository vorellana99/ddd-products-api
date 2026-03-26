import { DomainConflictException } from '@shared/domain/exceptions/conflict.exception';

export class CategoryAlreadyExistsException extends DomainConflictException {
  constructor(name: string) {
    super(`Category with name "${name}" already exists`);
  }
}

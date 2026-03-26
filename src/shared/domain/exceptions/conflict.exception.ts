import { DomainException } from './domain.exception';

export abstract class DomainConflictException extends DomainException {
  constructor(message: string) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

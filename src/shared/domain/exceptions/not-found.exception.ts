import { DomainException } from './domain.exception';

export abstract class DomainNotFoundException extends DomainException {
  constructor(message: string) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

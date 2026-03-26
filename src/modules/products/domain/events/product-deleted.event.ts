import { DomainEvent } from '@shared/domain/domain-event.base';

export class ProductDeletedEvent extends DomainEvent {
  constructor(readonly productId: string) {
    super('product.deleted');
  }
}

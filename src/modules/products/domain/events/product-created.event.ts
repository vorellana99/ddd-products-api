import { DomainEvent } from '@shared/domain/domain-event.base';

export class ProductCreatedEvent extends DomainEvent {
  constructor(
    readonly productId: string,
    readonly name: string,
    readonly sku: string,
  ) {
    super('product.created');
  }
}

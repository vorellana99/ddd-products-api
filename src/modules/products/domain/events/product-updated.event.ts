import { DomainEvent } from '@shared/domain/domain-event.base';

export class ProductUpdatedEvent extends DomainEvent {
  constructor(
    readonly productId: string,
    readonly updatedFields: string[],
  ) {
    super('product.updated');
  }
}

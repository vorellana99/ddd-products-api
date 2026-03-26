import { DomainEvent } from '@shared/domain/domain-event.base';

export class ProductDeactivatedEvent extends DomainEvent {
  constructor(readonly productId: string) {
    super('product.deactivated');
  }
}

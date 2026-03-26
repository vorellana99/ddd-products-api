import { Product } from './product.aggregate';
import { ProductName } from '../value-objects/product-name.vo';
import { ProductDescription } from '../value-objects/product-description.vo';
import { Money } from '../value-objects/money.vo';
import { Stock } from '../value-objects/stock.vo';
import { Sku } from '../value-objects/sku.vo';
import { ProductCategory, ProductCategoryEnum } from '../value-objects/product-category.vo';
import { ProductImage } from '../value-objects/product-image.vo';
import { ProductStatusEnum } from '../value-objects/product-status.vo';
import { ProductCreatedEvent } from '../events/product-created.event';
import { ProductUpdatedEvent } from '../events/product-updated.event';
import { ProductDeactivatedEvent } from '../events/product-deactivated.event';
import { ProductDeletedEvent } from '../events/product-deleted.event';

const makeProduct = (): Product =>
  Product.create({
    name: ProductName.create('Test Product'),
    description: ProductDescription.create('A test product description'),
    price: Money.create(99.99, 'USD'),
    stock: Stock.create(100),
    sku: Sku.create('TEST-001'),
    category: ProductCategory.create(ProductCategoryEnum.ELECTRONICS),
    images: [
      ProductImage.create('https://example.com/image.jpg', 'Test image'),
    ],
  });

describe('Product Aggregate', () => {
  describe('create()', () => {
    it('should create a product with ACTIVE status', () => {
      const product = makeProduct();

      expect(product.status.value).toBe(ProductStatusEnum.ACTIVE);
      expect(product.isActive()).toBe(true);
      expect(product.isDeleted()).toBe(false);
      expect(product.deletedAt).toBeNull();
    });

    it('should assign a valid UUID as id', () => {
      const product = makeProduct();
      expect(product.id.value).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
      );
    });

    it('should emit a ProductCreatedEvent', () => {
      const product = makeProduct();
      const events = product.pullDomainEvents();

      expect(events).toHaveLength(1);
      expect(events[0]).toBeInstanceOf(ProductCreatedEvent);

      const event = events[0] as ProductCreatedEvent;
      expect(event.sku).toBe('TEST-001');
      expect(event.name).toBe('Test Product');
    });

    it('should clear domain events after pulling', () => {
      const product = makeProduct();
      product.pullDomainEvents();
      expect(product.pullDomainEvents()).toHaveLength(0);
    });

    it('hasUnpublishedEvents() returns true when events are pending', () => {
      const product = makeProduct();
      expect(product.hasUnpublishedEvents()).toBe(true);
    });

    it('hasUnpublishedEvents() returns false after pulling events', () => {
      const product = makeProduct();
      product.pullDomainEvents();
      expect(product.hasUnpublishedEvents()).toBe(false);
    });
  });

  describe('update()', () => {
    it('should update name and emit ProductUpdatedEvent', () => {
      const product = makeProduct();
      product.pullDomainEvents();

      product.update({ name: ProductName.create('Updated Name') });

      expect(product.name.value).toBe('Updated Name');

      const events = product.pullDomainEvents();
      expect(events).toHaveLength(1);
      expect(events[0]).toBeInstanceOf(ProductUpdatedEvent);

      const event = events[0] as ProductUpdatedEvent;
      expect(event.updatedFields).toContain('name');
    });

    it('should update multiple fields at once', () => {
      const product = makeProduct();
      product.pullDomainEvents();

      product.update({
        name: ProductName.create('New Name'),
        stock: Stock.create(50),
        price: Money.create(199.99, 'USD'),
      });

      const events = product.pullDomainEvents();
      const event = events[0] as ProductUpdatedEvent;
      expect(event.updatedFields).toEqual(
        expect.arrayContaining(['name', 'stock', 'price']),
      );
    });

    it('should update description', () => {
      const product = makeProduct();
      product.pullDomainEvents();

      product.update({ description: ProductDescription.create('New description') });

      expect(product.description.value).toBe('New description');
      const events = product.pullDomainEvents();
      const event = events[0] as ProductUpdatedEvent;
      expect(event.updatedFields).toContain('description');
    });

    it('should update category', () => {
      const product = makeProduct();
      product.pullDomainEvents();

      product.update({ category: ProductCategory.create(ProductCategoryEnum.CLOTHING) });

      expect(product.category.value).toBe(ProductCategoryEnum.CLOTHING);
      const events = product.pullDomainEvents();
      const event = events[0] as ProductUpdatedEvent;
      expect(event.updatedFields).toContain('category');
    });

    it('should update images', () => {
      const product = makeProduct();
      product.pullDomainEvents();

      const newImages = [ProductImage.create('https://example.com/new.jpg', 'New image')];
      product.update({ images: newImages });

      expect(product.images).toHaveLength(1);
      expect(product.images[0].url).toBe('https://example.com/new.jpg');
      const events = product.pullDomainEvents();
      const event = events[0] as ProductUpdatedEvent;
      expect(event.updatedFields).toContain('images');
    });

    it('should not emit event if nothing changes', () => {
      const product = makeProduct();
      product.pullDomainEvents();

      product.update({});

      expect(product.pullDomainEvents()).toHaveLength(0);
    });
  });

  describe('deactivate()', () => {
    it('should set status to INACTIVE and emit ProductDeactivatedEvent', () => {
      const product = makeProduct();
      product.pullDomainEvents();

      product.deactivate();

      expect(product.isActive()).toBe(false);
      expect(product.status.value).toBe(ProductStatusEnum.INACTIVE);

      const events = product.pullDomainEvents();
      expect(events[0]).toBeInstanceOf(ProductDeactivatedEvent);
    });
  });

  describe('softDelete()', () => {
    it('should mark product as deleted and emit ProductDeletedEvent', () => {
      const product = makeProduct();
      product.pullDomainEvents();

      product.softDelete();

      expect(product.isDeleted()).toBe(true);
      expect(product.deletedAt).toBeInstanceOf(Date);

      const events = product.pullDomainEvents();
      expect(events[0]).toBeInstanceOf(ProductDeletedEvent);
    });
  });

  describe('Value Objects', () => {
    it('should throw if name is too short', () => {
      expect(() => ProductName.create('A')).toThrow();
    });

    it('should throw if stock is negative', () => {
      expect(() => Stock.create(-1)).toThrow();
    });

    it('should throw if price amount is negative', () => {
      expect(() => Money.create(-10, 'USD')).toThrow();
    });

    it('should throw if SKU format is invalid', () => {
      expect(() => Sku.create('invalid sku!')).toThrow();
    });

    it('should throw if image URL is invalid', () => {
      expect(() => ProductImage.create('not-a-url', 'alt')).toThrow();
    });
  });
});

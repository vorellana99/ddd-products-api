import { ProductMapper } from './product.mapper';
import { Product } from '../../domain/aggregates/product.aggregate';
import { ProductName } from '../../domain/value-objects/product-name.vo';
import { ProductDescription } from '../../domain/value-objects/product-description.vo';
import { Money } from '../../domain/value-objects/money.vo';
import { Stock } from '../../domain/value-objects/stock.vo';
import { Sku } from '../../domain/value-objects/sku.vo';
import { ProductCategory, ProductCategoryEnum } from '../../domain/value-objects/product-category.vo';
import { ProductStatus, ProductStatusEnum } from '../../domain/value-objects/product-status.vo';
import { ProductImage } from '../../domain/value-objects/product-image.vo';
import { ProductId } from '../../domain/value-objects/product-id.vo';
import { Product as PrismaProduct } from '@prisma/client';

const RAW_UUID = 'a3bb189e-8bf9-3888-9912-ace4e6543002';
const NOW = new Date('2026-03-26T00:00:00.000Z');

const rawProduct = {
  id: RAW_UUID,
  name: 'Gaming Laptop',
  description: 'High-end laptop',
  priceAmount: 1299.99 as unknown as PrismaProduct['priceAmount'],
  currency: 'USD',
  stock: 50,
  sku: 'LAPTOP-PRO-001',
  category: 'ELECTRONICS' as PrismaProduct['category'],
  status: 'ACTIVE' as PrismaProduct['status'],
  images: [{ url: 'https://example.com/img.jpg', altText: 'Laptop view' }],
  createdAt: NOW,
  updatedAt: NOW,
  deletedAt: null,
} as unknown as PrismaProduct;

const makeProduct = (): Product =>
  Product.reconstitute({
    id: ProductId.create(RAW_UUID),
    name: ProductName.create('Gaming Laptop'),
    description: ProductDescription.create('High-end laptop'),
    price: Money.create(1299.99, 'USD'),
    stock: Stock.create(50),
    sku: Sku.create('LAPTOP-PRO-001'),
    category: ProductCategory.create(ProductCategoryEnum.ELECTRONICS),
    status: ProductStatus.create(ProductStatusEnum.ACTIVE),
    images: [ProductImage.create('https://example.com/img.jpg', 'Laptop view')],
    createdAt: NOW,
    updatedAt: NOW,
    deletedAt: null,
  });

describe('ProductMapper', () => {
  describe('toDomain()', () => {
    it('maps raw Prisma record to a Product aggregate', () => {
      const product = ProductMapper.toDomain(rawProduct);

      expect(product).toBeInstanceOf(Product);
      expect(product.id.value).toBe(RAW_UUID);
      expect(product.name.value).toBe('Gaming Laptop');
      expect(product.description.value).toBe('High-end laptop');
      expect(product.price.amount).toBe(1299.99);
      expect(product.price.currency).toBe('USD');
      expect(product.stock.value).toBe(50);
      expect(product.sku.value).toBe('LAPTOP-PRO-001');
      expect(product.category.value).toBe(ProductCategoryEnum.ELECTRONICS);
      expect(product.status.value).toBe(ProductStatusEnum.ACTIVE);
      expect(product.images).toHaveLength(1);
      expect(product.images[0].url).toBe('https://example.com/img.jpg');
      expect(product.images[0].altText).toBe('Laptop view');
      expect(product.createdAt).toEqual(NOW);
      expect(product.deletedAt).toBeNull();
    });

    it('sets deletedAt when present', () => {
      const deletedAt = new Date();
      const raw = { ...rawProduct, deletedAt } as unknown as PrismaProduct;
      const product = ProductMapper.toDomain(raw);

      expect(product.deletedAt).toEqual(deletedAt);
      expect(product.isDeleted()).toBe(true);
    });
  });

  describe('toPersistence()', () => {
    it('maps a Product aggregate to persistence shape', () => {
      const product = makeProduct();
      const data = ProductMapper.toPersistence(product);

      expect(data.id).toBe(RAW_UUID);
      expect(data.name).toBe('Gaming Laptop');
      expect(data.description).toBe('High-end laptop');
      expect(data.priceAmount).toBe(1299.99);
      expect(data.currency).toBe('USD');
      expect(data.stock).toBe(50);
      expect(data.sku).toBe('LAPTOP-PRO-001');
      expect(data.category).toBe('ELECTRONICS');
      expect(data.status).toBe('ACTIVE');
      expect(data.images).toEqual([
        { url: 'https://example.com/img.jpg', altText: 'Laptop view' },
      ]);
      expect(data.deletedAt).toBeNull();
    });
  });
});

import { ProductResponseMapper } from './product-response.mapper';
import { Product } from '../../domain/aggregates/product.aggregate';
import { ProductName } from '../../domain/value-objects/product-name.vo';
import { ProductDescription } from '../../domain/value-objects/product-description.vo';
import { Money } from '../../domain/value-objects/money.vo';
import { Stock } from '../../domain/value-objects/stock.vo';
import { Sku } from '../../domain/value-objects/sku.vo';
import { ProductCategory, ProductCategoryEnum } from '../../domain/value-objects/product-category.vo';
import { ProductImage } from '../../domain/value-objects/product-image.vo';
import { ProductStatusEnum } from '../../domain/value-objects/product-status.vo';

const makeProduct = (): Product =>
  Product.create({
    name: ProductName.create('Gaming Laptop'),
    description: ProductDescription.create('A gaming laptop'),
    price: Money.create(1299.99, 'USD'),
    stock: Stock.create(50),
    sku: Sku.create('LAPTOP-001'),
    category: ProductCategory.create(ProductCategoryEnum.ELECTRONICS),
    images: [
      ProductImage.create('https://example.com/img.jpg', 'Laptop front view'),
    ],
  });

describe('ProductResponseMapper', () => {
  describe('toResponse()', () => {
    it('maps a Product to a ProductResponseDto', () => {
      const product = makeProduct();
      const dto = ProductResponseMapper.toResponse(product);

      expect(dto.id).toBe(product.id.value);
      expect(dto.name).toBe('Gaming Laptop');
      expect(dto.description).toBe('A gaming laptop');
      expect(dto.price).toEqual({ amount: 1299.99, currency: 'USD' });
      expect(dto.stock).toBe(50);
      expect(dto.sku).toBe('LAPTOP-001');
      expect(dto.category).toBe(ProductCategoryEnum.ELECTRONICS);
      expect(dto.status).toBe(ProductStatusEnum.ACTIVE);
      expect(dto.images).toEqual([
        { url: 'https://example.com/img.jpg', altText: 'Laptop front view' },
      ]);
      expect(dto.createdAt).toBeInstanceOf(Date);
      expect(dto.updatedAt).toBeInstanceOf(Date);
      expect(dto.deletedAt).toBeNull();
    });

    it('includes deletedAt when product is soft-deleted', () => {
      const product = makeProduct();
      product.softDelete();
      const dto = ProductResponseMapper.toResponse(product);

      expect(dto.deletedAt).toBeInstanceOf(Date);
    });

    it('maps an empty images array', () => {
      const product = Product.create({
        name: ProductName.create('Simple Product'),
        description: ProductDescription.create(''),
        price: Money.create(10, 'USD'),
        stock: Stock.create(1),
        sku: Sku.create('SIMP-001'),
        category: ProductCategory.create(ProductCategoryEnum.OTHER),
        images: [],
      });

      const dto = ProductResponseMapper.toResponse(product);
      expect(dto.images).toEqual([]);
    });
  });
});

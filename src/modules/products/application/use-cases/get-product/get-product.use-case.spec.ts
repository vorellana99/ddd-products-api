import { GetProductUseCase } from './get-product.use-case';
import { IProductRepository } from '../../../domain/repositories/product.repository';
import { ProductNotFoundException } from '../../../domain/exceptions/product-not-found.exception';
import { Product } from '../../../domain/aggregates/product.aggregate';
import { ProductName } from '../../../domain/value-objects/product-name.vo';
import { ProductDescription } from '../../../domain/value-objects/product-description.vo';
import { Money } from '../../../domain/value-objects/money.vo';
import { Stock } from '../../../domain/value-objects/stock.vo';
import { Sku } from '../../../domain/value-objects/sku.vo';
import { ProductCategory, ProductCategoryEnum } from '../../../domain/value-objects/product-category.vo';
import { ProductImage } from '../../../domain/value-objects/product-image.vo';

const mockRepository = (): jest.Mocked<IProductRepository> => ({
  save: jest.fn(),
  findById: jest.fn(),
  findBySku: jest.fn(),
  findAll: jest.fn(),
  exists: jest.fn(),
});

const VALID_UUID = 'a3bb189e-8bf9-3888-9912-ace4e6543002';

const makeProduct = (): Product =>
  Product.create({
    name: ProductName.create('Test Product'),
    description: ProductDescription.create('A description'),
    price: Money.create(99.99, 'USD'),
    stock: Stock.create(10),
    sku: Sku.create('TEST-001'),
    category: ProductCategory.create(ProductCategoryEnum.ELECTRONICS),
    images: [ProductImage.create('https://example.com/img.jpg', 'Alt text')],
  });

describe('GetProductUseCase', () => {
  let useCase: GetProductUseCase;
  let repository: jest.Mocked<IProductRepository>;

  beforeEach(() => {
    repository = mockRepository();
    useCase = new GetProductUseCase(repository);
  });

  it('returns the product when found and not deleted', async () => {
    const product = makeProduct();
    repository.findById.mockResolvedValue(product);

    const result = await useCase.execute(VALID_UUID);

    expect(result).toBe(product);
    expect(repository.findById).toHaveBeenCalledTimes(1);
  });

  it('throws ProductNotFoundException when product is not found', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(useCase.execute(VALID_UUID)).rejects.toThrow(
      ProductNotFoundException,
    );
  });

  it('throws ProductNotFoundException when product is soft-deleted', async () => {
    const product = makeProduct();
    product.softDelete();
    repository.findById.mockResolvedValue(product);

    await expect(useCase.execute(VALID_UUID)).rejects.toThrow(
      ProductNotFoundException,
    );
  });
});

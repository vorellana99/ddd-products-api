import { UpdateProductUseCase } from './update-product.use-case';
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

const VALID_UUID = 'a3bb189e-8bf9-3888-9912-ace4e6543002';

const mockRepository = (): jest.Mocked<IProductRepository> => ({
  save: jest.fn(),
  findById: jest.fn(),
  findBySku: jest.fn(),
  findAll: jest.fn(),
  exists: jest.fn(),
});

const makeProduct = (): Product =>
  Product.create({
    name: ProductName.create('Original Name'),
    description: ProductDescription.create('Original description'),
    price: Money.create(50, 'USD'),
    stock: Stock.create(5),
    sku: Sku.create('ORIG-001'),
    category: ProductCategory.create(ProductCategoryEnum.BOOKS),
    images: [ProductImage.create('https://example.com/img.jpg', 'Alt text')],
  });

describe('UpdateProductUseCase', () => {
  let useCase: UpdateProductUseCase;
  let repository: jest.Mocked<IProductRepository>;

  beforeEach(() => {
    repository = mockRepository();
    useCase = new UpdateProductUseCase(repository);
  });

  it('updates the product and returns it', async () => {
    const product = makeProduct();
    repository.findById.mockResolvedValue(product);
    repository.save.mockResolvedValue(undefined);

    const result = await useCase.execute({
      id: VALID_UUID,
      name: 'Updated Name',
    });

    expect(result).toBeInstanceOf(Product);
    expect(result.name.value).toBe('Updated Name');
    expect(repository.save).toHaveBeenCalledWith(result);
  });

  it('updates only the fields that are provided', async () => {
    const product = makeProduct();
    repository.findById.mockResolvedValue(product);
    repository.save.mockResolvedValue(undefined);

    await useCase.execute({ id: VALID_UUID, stock: 99 });

    expect(product.stock.value).toBe(99);
    expect(product.name.value).toBe('Original Name');
  });

  it('updates price, category, images, and description', async () => {
    const product = makeProduct();
    repository.findById.mockResolvedValue(product);
    repository.save.mockResolvedValue(undefined);

    await useCase.execute({
      id: VALID_UUID,
      description: 'New desc',
      price: { amount: 200, currency: 'EUR' },
      category: ProductCategoryEnum.ELECTRONICS,
      images: [{ url: 'https://example.com/new.jpg', altText: 'New image' }],
    });

    expect(product.description.value).toBe('New desc');
    expect(product.price.amount).toBe(200);
    expect(product.price.currency).toBe('EUR');
    expect(product.category.value).toBe(ProductCategoryEnum.ELECTRONICS);
    expect(product.images[0].url).toBe('https://example.com/new.jpg');
  });

  it('throws ProductNotFoundException when product is not found', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(
      useCase.execute({ id: VALID_UUID, name: 'New Name' }),
    ).rejects.toThrow(ProductNotFoundException);
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('throws ProductNotFoundException when product is soft-deleted', async () => {
    const product = makeProduct();
    product.softDelete();
    repository.findById.mockResolvedValue(product);

    await expect(
      useCase.execute({ id: VALID_UUID, name: 'New Name' }),
    ).rejects.toThrow(ProductNotFoundException);
  });
});

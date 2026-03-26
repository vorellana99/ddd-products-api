import { ListProductsUseCase } from './list-products.use-case';
import { IProductRepository } from '../../../domain/repositories/product.repository';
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

describe('ListProductsUseCase', () => {
  let useCase: ListProductsUseCase;
  let repository: jest.Mocked<IProductRepository>;

  beforeEach(() => {
    repository = mockRepository();
    useCase = new ListProductsUseCase(repository);
  });

  it('returns a paginated result from the repository', async () => {
    const product = makeProduct();
    const paginatedResult = {
      data: [product],
      total: 1,
      limit: 10,
      offset: 0,
    };
    repository.findAll.mockResolvedValue(paginatedResult);

    const result = await useCase.execute({ limit: 10, offset: 0 });

    expect(result).toEqual(paginatedResult);
    expect(repository.findAll).toHaveBeenCalledWith({ limit: 10, offset: 0 });
  });

  it('returns an empty list when no products exist', async () => {
    repository.findAll.mockResolvedValue({
      data: [],
      total: 0,
      limit: 10,
      offset: 0,
    });

    const result = await useCase.execute({ limit: 10, offset: 0 });

    expect(result.data).toHaveLength(0);
    expect(result.total).toBe(0);
  });

  it('forwards limit and offset to the repository', async () => {
    repository.findAll.mockResolvedValue({
      data: [],
      total: 0,
      limit: 5,
      offset: 20,
    });

    await useCase.execute({ limit: 5, offset: 20 });

    expect(repository.findAll).toHaveBeenCalledWith({ limit: 5, offset: 20 });
  });
});

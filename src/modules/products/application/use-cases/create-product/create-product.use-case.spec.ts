import { CreateProductUseCase, CreateProductCommand } from './create-product.use-case';
import { IProductRepository } from '../../../domain/repositories/product.repository';
import { ProductAlreadyExistsException } from '../../../domain/exceptions/product-already-exists.exception';
import { Product } from '../../../domain/aggregates/product.aggregate';

const mockProductRepository = (): jest.Mocked<IProductRepository> => ({
  save: jest.fn(),
  findById: jest.fn(),
  findBySku: jest.fn(),
  findAll: jest.fn(),
  exists: jest.fn(),
});

const validCommand: CreateProductCommand = {
  name: 'Gaming Laptop',
  description: 'A powerful gaming laptop',
  price: { amount: 1299.99, currency: 'USD' },
  stock: 10,
  sku: 'LAPTOP-001',
  category: 'ELECTRONICS',
  images: [{ url: 'https://example.com/laptop.jpg', altText: 'Gaming Laptop' }],
};

describe('CreateProductUseCase', () => {
  let useCase: CreateProductUseCase;
  let repository: jest.Mocked<IProductRepository>;

  beforeEach(() => {
    repository = mockProductRepository();
    useCase = new CreateProductUseCase(repository);
  });

  it('should create and persist a product successfully', async () => {
    repository.findBySku.mockResolvedValue(null);
    repository.save.mockResolvedValue(undefined);

    const product = await useCase.execute(validCommand);

    expect(product).toBeInstanceOf(Product);
    expect(product.name.value).toBe('Gaming Laptop');
    expect(product.sku.value).toBe('LAPTOP-001');
    expect(product.isActive()).toBe(true);
    expect(repository.save).toHaveBeenCalledTimes(1);
    expect(repository.save).toHaveBeenCalledWith(product);
  });

  it('should throw ProductAlreadyExistsException if SKU already exists', async () => {
    const existingProduct = {} as Product;
    repository.findBySku.mockResolvedValue(existingProduct);

    await expect(useCase.execute(validCommand)).rejects.toThrow(
      ProductAlreadyExistsException,
    );
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('should emit a ProductCreatedEvent after creation', async () => {
    repository.findBySku.mockResolvedValue(null);
    repository.save.mockResolvedValue(undefined);

    const product = await useCase.execute(validCommand);
    const events = product.pullDomainEvents();

    expect(events).toHaveLength(1);
    expect(events[0].eventName).toBe('product.created');
  });

  it('should normalize SKU to uppercase', async () => {
    repository.findBySku.mockResolvedValue(null);
    repository.save.mockResolvedValue(undefined);

    const product = await useCase.execute({ ...validCommand, sku: 'laptop-001' });
    expect(product.sku.value).toBe('LAPTOP-001');
  });
});

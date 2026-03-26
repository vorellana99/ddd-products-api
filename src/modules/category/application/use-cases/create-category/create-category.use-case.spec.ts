import { CreateCategoryUseCase, CreateCategoryCommand } from './create-category.use-case';
import { ICategoryRepository } from '../../../domain/repositories/category.repository';
import { CategoryAlreadyExistsException } from '../../../domain/exceptions/category-already-exists.exception';
import { Category } from '../../../domain/entities/category.entity';

const mockRepository = (): jest.Mocked<ICategoryRepository> => ({
  save: jest.fn(),
  findById: jest.fn(),
  findByName: jest.fn(),
  findAll: jest.fn(),
});

const validCommand: CreateCategoryCommand = {
  name: 'Electronics',
  description: 'Electronic devices',
};

describe('CreateCategoryUseCase', () => {
  let useCase: CreateCategoryUseCase;
  let repository: jest.Mocked<ICategoryRepository>;

  beforeEach(() => {
    repository = mockRepository();
    useCase = new CreateCategoryUseCase(repository);
  });

  it('creates and persists a category successfully', async () => {
    repository.findByName.mockResolvedValue(null);
    repository.save.mockResolvedValue(undefined);

    const result = await useCase.execute(validCommand);

    expect(result).toBeInstanceOf(Category);
    expect(result.name).toBe('Electronics');
    expect(result.description).toBe('Electronic devices');
    expect(result.isActive).toBe(true);
    expect(repository.save).toHaveBeenCalledWith(result);
  });

  it('creates a category without description', async () => {
    repository.findByName.mockResolvedValue(null);
    repository.save.mockResolvedValue(undefined);

    const result = await useCase.execute({ name: 'Books' });

    expect(result.description).toBe('');
  });

  it('throws CategoryAlreadyExistsException when name is taken', async () => {
    const existing = Category.create({ name: 'Electronics' });
    repository.findByName.mockResolvedValue(existing);

    await expect(useCase.execute(validCommand)).rejects.toThrow(
      CategoryAlreadyExistsException,
    );
    expect(repository.save).not.toHaveBeenCalled();
  });
});

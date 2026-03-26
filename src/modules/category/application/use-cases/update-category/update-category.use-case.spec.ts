import { UpdateCategoryUseCase } from './update-category.use-case';
import { ICategoryRepository } from '../../../domain/repositories/category.repository';
import { CategoryNotFoundException } from '../../../domain/exceptions/category-not-found.exception';
import { Category } from '../../../domain/entities/category.entity';

const VALID_UUID = 'b5cc289e-9bf9-4888-ab12-bce4e7654103';

const mockRepository = (): jest.Mocked<ICategoryRepository> => ({
  save: jest.fn(),
  findById: jest.fn(),
  findByName: jest.fn(),
  findAll: jest.fn(),
});

describe('UpdateCategoryUseCase', () => {
  let useCase: UpdateCategoryUseCase;
  let repository: jest.Mocked<ICategoryRepository>;

  beforeEach(() => {
    repository = mockRepository();
    useCase = new UpdateCategoryUseCase(repository);
  });

  it('updates the category and returns it', async () => {
    const category = Category.create({ name: 'Electronics', description: 'Old desc' });
    repository.findById.mockResolvedValue(category);
    repository.save.mockResolvedValue(undefined);

    const result = await useCase.execute({
      id: VALID_UUID,
      name: 'Tech',
      description: 'New desc',
    });

    expect(result).toBeInstanceOf(Category);
    expect(result.name).toBe('Tech');
    expect(result.description).toBe('New desc');
    expect(repository.save).toHaveBeenCalledWith(result);
  });

  it('updates only name when description is not provided', async () => {
    const category = Category.create({ name: 'Electronics', description: 'Old desc' });
    repository.findById.mockResolvedValue(category);
    repository.save.mockResolvedValue(undefined);

    await useCase.execute({ id: VALID_UUID, name: 'Tech' });

    expect(category.name).toBe('Tech');
    expect(category.description).toBe('Old desc');
  });

  it('throws CategoryNotFoundException when category is not found', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(
      useCase.execute({ id: VALID_UUID, name: 'Tech' }),
    ).rejects.toThrow(CategoryNotFoundException);
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('throws CategoryNotFoundException when category is soft-deleted', async () => {
    const category = Category.create({ name: 'Electronics' });
    category.softDelete();
    repository.findById.mockResolvedValue(category);

    await expect(
      useCase.execute({ id: VALID_UUID, name: 'Tech' }),
    ).rejects.toThrow(CategoryNotFoundException);
  });
});

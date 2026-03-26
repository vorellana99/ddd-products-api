import { GetCategoryUseCase } from './get-category.use-case';
import { ICategoryRepository } from '../../../domain/repositories/category.repository';
import { CategoryNotFoundException } from '../../../domain/exceptions/category-not-found.exception';
import { Category } from '../../../domain/entities/category.entity';

const mockRepository = (): jest.Mocked<ICategoryRepository> => ({
  save: jest.fn(),
  findById: jest.fn(),
  findByName: jest.fn(),
  findAll: jest.fn(),
});

const VALID_UUID = 'b5cc289e-9bf9-4888-ab12-bce4e7654103';

describe('GetCategoryUseCase', () => {
  let useCase: GetCategoryUseCase;
  let repository: jest.Mocked<ICategoryRepository>;

  beforeEach(() => {
    repository = mockRepository();
    useCase = new GetCategoryUseCase(repository);
  });

  it('returns the category when found and not deleted', async () => {
    const category = Category.create({ name: 'Electronics' });
    repository.findById.mockResolvedValue(category);

    const result = await useCase.execute(VALID_UUID);

    expect(result).toBe(category);
    expect(repository.findById).toHaveBeenCalledWith(VALID_UUID);
  });

  it('throws CategoryNotFoundException when category is not found', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(useCase.execute(VALID_UUID)).rejects.toThrow(
      CategoryNotFoundException,
    );
  });

  it('throws CategoryNotFoundException when category is soft-deleted', async () => {
    const category = Category.create({ name: 'Electronics' });
    category.softDelete();
    repository.findById.mockResolvedValue(category);

    await expect(useCase.execute(VALID_UUID)).rejects.toThrow(
      CategoryNotFoundException,
    );
  });
});

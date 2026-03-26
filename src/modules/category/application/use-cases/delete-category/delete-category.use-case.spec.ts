import { DeleteCategoryUseCase } from './delete-category.use-case';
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

describe('DeleteCategoryUseCase', () => {
  let useCase: DeleteCategoryUseCase;
  let repository: jest.Mocked<ICategoryRepository>;

  beforeEach(() => {
    repository = mockRepository();
    useCase = new DeleteCategoryUseCase(repository);
  });

  it('soft-deletes the category and saves it', async () => {
    const category = Category.create({ name: 'Electronics' });
    repository.findById.mockResolvedValue(category);
    repository.save.mockResolvedValue(undefined);

    await useCase.execute(VALID_UUID);

    expect(category.isDeleted()).toBe(true);
    expect(category.deletedAt).toBeInstanceOf(Date);
    expect(repository.save).toHaveBeenCalledWith(category);
  });

  it('throws CategoryNotFoundException when category is not found', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(useCase.execute(VALID_UUID)).rejects.toThrow(
      CategoryNotFoundException,
    );
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('throws CategoryNotFoundException when category is already deleted', async () => {
    const category = Category.create({ name: 'Electronics' });
    category.softDelete();
    repository.findById.mockResolvedValue(category);

    await expect(useCase.execute(VALID_UUID)).rejects.toThrow(
      CategoryNotFoundException,
    );
    expect(repository.save).not.toHaveBeenCalled();
  });
});

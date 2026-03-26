import { ListCategoriesUseCase } from './list-categories.use-case';
import { ICategoryRepository } from '../../../domain/repositories/category.repository';
import { Category } from '../../../domain/entities/category.entity';

const mockRepository = (): jest.Mocked<ICategoryRepository> => ({
  save: jest.fn(),
  findById: jest.fn(),
  findByName: jest.fn(),
  findAll: jest.fn(),
});

describe('ListCategoriesUseCase', () => {
  let useCase: ListCategoriesUseCase;
  let repository: jest.Mocked<ICategoryRepository>;

  beforeEach(() => {
    repository = mockRepository();
    useCase = new ListCategoriesUseCase(repository);
  });

  it('returns a paginated result from the repository', async () => {
    const category = Category.create({ name: 'Electronics' });
    const paginatedResult = {
      data: [category],
      total: 1,
      limit: 10,
      offset: 0,
    };
    repository.findAll.mockResolvedValue(paginatedResult);

    const result = await useCase.execute({ limit: 10, offset: 0 });

    expect(result).toEqual(paginatedResult);
    expect(repository.findAll).toHaveBeenCalledWith({ limit: 10, offset: 0 });
  });

  it('returns an empty list when no categories exist', async () => {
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
      offset: 15,
    });

    await useCase.execute({ limit: 5, offset: 15 });

    expect(repository.findAll).toHaveBeenCalledWith({ limit: 5, offset: 15 });
  });
});

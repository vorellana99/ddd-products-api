import { PrismaClient } from '@prisma/client';
import { PrismaService } from '../../src/shared/infrastructure/prisma/prisma.service';
import { PrismaCategoryRepository } from '../../src/modules/category/infrastructure/persistence/prisma-category.repository';
import { Category } from '../../src/modules/category/domain/entities/category.entity';

// PrismaClient is cast as PrismaService — compatible because PrismaService extends PrismaClient
function makePrismaService(url: string): PrismaService {
  return new PrismaClient({
    datasources: { db: { url } },
  }) as unknown as PrismaService;
}

const makeCategory = (name = 'Electronics'): Category =>
  Category.create({ name, description: 'Test description' });

describe('PrismaCategoryRepository (Integration)', () => {
  let prisma: PrismaService;
  let repository: PrismaCategoryRepository;

  beforeAll(async () => {
    prisma = makePrismaService(process.env.DATABASE_URL_TEST!);
    await (prisma as unknown as PrismaClient).$connect();
    repository = new PrismaCategoryRepository(prisma);
  });

  afterAll(async () => {
    await (prisma as unknown as PrismaClient).$disconnect();
  });

  beforeEach(async () => {
    await prisma.category.deleteMany();
  });

  // ─── save() + findById() ──────────────────────────────────────────────────

  describe('save() + findById()', () => {
    it('persists a new category and retrieves it by id', async () => {
      const category = makeCategory();
      await repository.save(category);

      const found = await repository.findById(category.id);

      expect(found).not.toBeNull();
      expect(found!.id).toBe(category.id);
      expect(found!.name).toBe('Electronics');
      expect(found!.description).toBe('Test description');
      expect(found!.isActive).toBe(true);
      expect(found!.deletedAt).toBeNull();
    });

    it('updates an existing category on second save', async () => {
      const category = makeCategory();
      await repository.save(category);

      category.update({ name: 'Tech', description: 'Updated description' });
      await repository.save(category);

      const found = await repository.findById(category.id);
      expect(found!.name).toBe('Tech');
      expect(found!.description).toBe('Updated description');
    });

    it('persists soft-delete', async () => {
      const category = makeCategory();
      await repository.save(category);

      category.softDelete();
      await repository.save(category);

      const found = await repository.findById(category.id);
      expect(found!.isDeleted()).toBe(true);
      expect(found!.deletedAt).toBeInstanceOf(Date);
    });

    it('returns null when category does not exist', async () => {
      const result = await repository.findById('00000000-0000-4000-8000-000000000000');
      expect(result).toBeNull();
    });
  });

  // ─── findByName() ────────────────────────────────────────────────────────

  describe('findByName()', () => {
    it('returns the category by name', async () => {
      await repository.save(makeCategory('Sports'));

      const found = await repository.findByName('Sports');

      expect(found).not.toBeNull();
      expect(found!.name).toBe('Sports');
    });

    it('returns null for non-existent name', async () => {
      const result = await repository.findByName('NonExistent');
      expect(result).toBeNull();
    });

    it('returns null for soft-deleted category', async () => {
      const category = makeCategory('Clothing');
      await repository.save(category);

      category.softDelete();
      await repository.save(category);

      const result = await repository.findByName('Clothing');
      expect(result).toBeNull();
    });
  });

  // ─── findAll() ───────────────────────────────────────────────────────────

  describe('findAll()', () => {
    it('returns an empty result when no categories exist', async () => {
      const result = await repository.findAll({ limit: 10, offset: 0 });

      expect(result.data).toHaveLength(0);
      expect(result.total).toBe(0);
    });

    it('returns all non-deleted categories', async () => {
      await repository.save(makeCategory('Electronics'));
      await repository.save(makeCategory('Books'));

      const result = await repository.findAll({ limit: 10, offset: 0 });

      expect(result.total).toBe(2);
      expect(result.data).toHaveLength(2);
    });

    it('excludes soft-deleted categories from results and count', async () => {
      const active = makeCategory('Sports');
      const deleted = makeCategory('Deleted Category');

      await repository.save(active);
      await repository.save(deleted);

      deleted.softDelete();
      await repository.save(deleted);

      const result = await repository.findAll({ limit: 10, offset: 0 });

      expect(result.total).toBe(1);
      expect(result.data[0].name).toBe('Sports');
    });

    it('respects limit', async () => {
      await repository.save(makeCategory('Cat A'));
      await repository.save(makeCategory('Cat B'));
      await repository.save(makeCategory('Cat C'));

      const result = await repository.findAll({ limit: 2, offset: 0 });

      expect(result.data).toHaveLength(2);
      expect(result.total).toBe(3);
      expect(result.limit).toBe(2);
    });

    it('respects offset', async () => {
      await repository.save(makeCategory('Cat X'));
      await repository.save(makeCategory('Cat Y'));
      await repository.save(makeCategory('Cat Z'));

      const result = await repository.findAll({ limit: 10, offset: 2 });

      expect(result.data).toHaveLength(1);
      expect(result.offset).toBe(2);
    });
  });
});

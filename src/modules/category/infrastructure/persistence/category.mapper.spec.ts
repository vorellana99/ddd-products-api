import { CategoryMapper } from './category.mapper';
import { Category } from '../../domain/entities/category.entity';
import { Category as PrismaCategory } from '@prisma/client';

const NOW = new Date('2026-03-26T00:00:00.000Z');
const RAW_UUID = 'b5cc289e-9bf9-4888-ab12-bce4e7654103';

const rawCategory: PrismaCategory = {
  id: RAW_UUID,
  name: 'Electronics',
  description: 'Electronic devices',
  isActive: true,
  createdAt: NOW,
  updatedAt: NOW,
  deletedAt: null,
};

describe('CategoryMapper', () => {
  describe('toDomain()', () => {
    it('maps raw Prisma record to a Category entity', () => {
      const category = CategoryMapper.toDomain(rawCategory);

      expect(category).toBeInstanceOf(Category);
      expect(category.id).toBe(RAW_UUID);
      expect(category.name).toBe('Electronics');
      expect(category.description).toBe('Electronic devices');
      expect(category.isActive).toBe(true);
      expect(category.createdAt).toEqual(NOW);
      expect(category.updatedAt).toEqual(NOW);
      expect(category.deletedAt).toBeNull();
      expect(category.isDeleted()).toBe(false);
    });

    it('maps a soft-deleted record correctly', () => {
      const deletedAt = new Date();
      const raw: PrismaCategory = { ...rawCategory, deletedAt };
      const category = CategoryMapper.toDomain(raw);

      expect(category.deletedAt).toEqual(deletedAt);
      expect(category.isDeleted()).toBe(true);
    });

    it('maps an inactive category', () => {
      const raw: PrismaCategory = { ...rawCategory, isActive: false };
      const category = CategoryMapper.toDomain(raw);

      expect(category.isActive).toBe(false);
    });
  });

  describe('toPersistence()', () => {
    it('maps a Category entity to persistence shape', () => {
      const category = Category.reconstitute({
        id: RAW_UUID,
        name: 'Electronics',
        description: 'Electronic devices',
        isActive: true,
        createdAt: NOW,
        updatedAt: NOW,
        deletedAt: null,
      });

      const data = CategoryMapper.toPersistence(category);

      expect(data.id).toBe(RAW_UUID);
      expect(data.name).toBe('Electronics');
      expect(data.description).toBe('Electronic devices');
      expect(data.isActive).toBe(true);
      expect(data.createdAt).toEqual(NOW);
      expect(data.deletedAt).toBeNull();
    });

    it('includes deletedAt when category is soft-deleted', () => {
      const category = Category.create({ name: 'Books' });
      category.softDelete();
      const data = CategoryMapper.toPersistence(category);

      expect(data.deletedAt).toBeInstanceOf(Date);
    });
  });
});

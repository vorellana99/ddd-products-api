import { Category } from './category.entity';

describe('Category entity', () => {
  describe('create()', () => {
    it('creates a category with valid props', () => {
      const category = Category.create({ name: 'Electronics', description: 'Devices' });

      expect(category.id).toBeDefined();
      expect(category.name).toBe('Electronics');
      expect(category.description).toBe('Devices');
      expect(category.isActive).toBe(true);
      expect(category.deletedAt).toBeNull();
      expect(category.isDeleted()).toBe(false);
    });

    it('trims name and description on create', () => {
      const category = Category.create({ name: '  Books  ', description: '  Great reads  ' });

      expect(category.name).toBe('Books');
      expect(category.description).toBe('Great reads');
    });

    it('defaults description to empty string when not provided', () => {
      const category = Category.create({ name: 'Sports' });

      expect(category.description).toBe('');
    });

    it('throws when name is too short', () => {
      expect(() => Category.create({ name: 'A' })).toThrow(
        'Category name must be at least 2 characters',
      );
    });

    it('throws when name is empty', () => {
      expect(() => Category.create({ name: '' })).toThrow(
        'Category name must be at least 2 characters',
      );
    });

    it('throws when name exceeds 50 characters', () => {
      expect(() => Category.create({ name: 'A'.repeat(51) })).toThrow(
        'Category name must be at most 50 characters',
      );
    });
  });

  describe('reconstitute()', () => {
    it('rebuilds a category from raw props without validation', () => {
      const now = new Date();
      const category = Category.reconstitute({
        id: 'some-uuid',
        name: 'Clothing',
        description: 'Apparel',
        isActive: false,
        createdAt: now,
        updatedAt: now,
        deletedAt: now,
      });

      expect(category.id).toBe('some-uuid');
      expect(category.isActive).toBe(false);
      expect(category.deletedAt).toBe(now);
      expect(category.isDeleted()).toBe(true);
    });
  });

  describe('update()', () => {
    it('updates name and description', () => {
      const category = Category.create({ name: 'Electronics' });
      const before = category.updatedAt;

      category.update({ name: 'Tech', description: 'All things tech' });

      expect(category.name).toBe('Tech');
      expect(category.description).toBe('All things tech');
      expect(category.updatedAt.getTime()).toBeGreaterThanOrEqual(before.getTime());
    });

    it('updates only name when description is not provided', () => {
      const category = Category.create({ name: 'Electronics', description: 'Devices' });

      category.update({ name: 'Tech' });

      expect(category.name).toBe('Tech');
      expect(category.description).toBe('Devices');
    });

    it('throws when updating with invalid name', () => {
      const category = Category.create({ name: 'Electronics' });

      expect(() => category.update({ name: 'X' })).toThrow(
        'Category name must be at least 2 characters',
      );
    });
  });

  describe('softDelete()', () => {
    it('marks the category as deleted', () => {
      const category = Category.create({ name: 'Home' });

      expect(category.isDeleted()).toBe(false);

      category.softDelete();

      expect(category.isDeleted()).toBe(true);
      expect(category.deletedAt).toBeInstanceOf(Date);
    });
  });
});

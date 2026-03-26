import { CategoryResponseMapper } from './category-response.mapper';
import { Category } from '../../domain/entities/category.entity';

describe('CategoryResponseMapper', () => {
  describe('toResponse()', () => {
    it('maps a Category entity to a CategoryResponseDto', () => {
      const category = Category.create({
        name: 'Electronics',
        description: 'Electronic devices',
      });

      const dto = CategoryResponseMapper.toResponse(category);

      expect(dto.id).toBe(category.id);
      expect(dto.name).toBe('Electronics');
      expect(dto.description).toBe('Electronic devices');
      expect(dto.isActive).toBe(true);
      expect(dto.createdAt).toBeInstanceOf(Date);
      expect(dto.updatedAt).toBeInstanceOf(Date);
      expect(dto.deletedAt).toBeNull();
    });

    it('maps a category with no description (empty string)', () => {
      const category = Category.create({ name: 'Sports' });
      const dto = CategoryResponseMapper.toResponse(category);

      expect(dto.description).toBe('');
    });

    it('maps deletedAt when category is soft-deleted', () => {
      const category = Category.create({ name: 'Books' });
      category.softDelete();
      const dto = CategoryResponseMapper.toResponse(category);

      expect(dto.deletedAt).toBeInstanceOf(Date);
    });

    it('preserves isActive value', () => {
      const now = new Date();
      const category = Category.reconstitute({
        id: 'some-uuid',
        name: 'Clothing',
        description: '',
        isActive: false,
        createdAt: now,
        updatedAt: now,
        deletedAt: null,
      });

      const dto = CategoryResponseMapper.toResponse(category);
      expect(dto.isActive).toBe(false);
    });
  });
});

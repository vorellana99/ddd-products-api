import { ProductCategory, ProductCategoryEnum } from './product-category.vo';

describe('ProductCategory', () => {
  describe('create()', () => {
    it.each(Object.values(ProductCategoryEnum))(
      'accepts valid enum value "%s"',
      (value) => {
        const category = ProductCategory.create(value);
        expect(category.value).toBe(value);
      },
    );

    it('throws for an invalid category string', () => {
      expect(() => ProductCategory.create('INVALID')).toThrow(
        'Invalid product category',
      );
    });

    it('throws for an empty string', () => {
      expect(() => ProductCategory.create('')).toThrow('Invalid product category');
    });
  });

  describe('equals()', () => {
    it('returns true for the same category', () => {
      const a = ProductCategory.create(ProductCategoryEnum.ELECTRONICS);
      const b = ProductCategory.create(ProductCategoryEnum.ELECTRONICS);
      expect(a.equals(b)).toBe(true);
    });

    it('returns false for different categories', () => {
      const a = ProductCategory.create(ProductCategoryEnum.ELECTRONICS);
      const b = ProductCategory.create(ProductCategoryEnum.CLOTHING);
      expect(a.equals(b)).toBe(false);
    });
  });
});

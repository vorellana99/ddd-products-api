import { ProductStatus, ProductStatusEnum } from './product-status.vo';

describe('ProductStatus', () => {
  describe('create()', () => {
    it.each(Object.values(ProductStatusEnum))(
      'accepts valid enum value "%s"',
      (value) => {
        const status = ProductStatus.create(value);
        expect(status.value).toBe(value);
      },
    );

    it('throws for an invalid status string', () => {
      expect(() => ProductStatus.create('UNKNOWN')).toThrow(
        'Invalid product status',
      );
    });
  });

  describe('isActive()', () => {
    it('returns true when status is ACTIVE', () => {
      const status = ProductStatus.create(ProductStatusEnum.ACTIVE);
      expect(status.isActive()).toBe(true);
    });

    it('returns false when status is INACTIVE', () => {
      const status = ProductStatus.create(ProductStatusEnum.INACTIVE);
      expect(status.isActive()).toBe(false);
    });

    it('returns false when status is DISCONTINUED', () => {
      const status = ProductStatus.create(ProductStatusEnum.DISCONTINUED);
      expect(status.isActive()).toBe(false);
    });
  });

  describe('isDiscontinued()', () => {
    it('returns true when status is DISCONTINUED', () => {
      const status = ProductStatus.create(ProductStatusEnum.DISCONTINUED);
      expect(status.isDiscontinued()).toBe(true);
    });

    it('returns false when status is ACTIVE', () => {
      const status = ProductStatus.create(ProductStatusEnum.ACTIVE);
      expect(status.isDiscontinued()).toBe(false);
    });
  });

  describe('equals()', () => {
    it('returns true for the same status', () => {
      const a = ProductStatus.create(ProductStatusEnum.ACTIVE);
      const b = ProductStatus.create(ProductStatusEnum.ACTIVE);
      expect(a.equals(b)).toBe(true);
    });

    it('returns false for different statuses', () => {
      const a = ProductStatus.create(ProductStatusEnum.ACTIVE);
      const b = ProductStatus.create(ProductStatusEnum.INACTIVE);
      expect(a.equals(b)).toBe(false);
    });
  });
});

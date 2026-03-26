import { ProductName } from './product-name.vo';

describe('ProductName', () => {
  describe('create()', () => {
    it('accepts a name within bounds', () => {
      const name = ProductName.create('Gaming Laptop');
      expect(name.value).toBe('Gaming Laptop');
    });

    it('trims surrounding whitespace', () => {
      const name = ProductName.create('  Laptop  ');
      expect(name.value).toBe('Laptop');
    });

    it('accepts minimum length name (2 chars)', () => {
      const name = ProductName.create('AB');
      expect(name.value).toBe('AB');
    });

    it('accepts maximum length name (100 chars)', () => {
      const name = ProductName.create('A'.repeat(100));
      expect(name.value).toBe('A'.repeat(100));
    });

    it('throws when name is too short (1 char)', () => {
      expect(() => ProductName.create('A')).toThrow(
        'ProductName must be at least 2 characters',
      );
    });

    it('throws when name is empty', () => {
      expect(() => ProductName.create('')).toThrow(
        'ProductName must be at least 2 characters',
      );
    });

    it('throws when trimmed name exceeds 100 characters', () => {
      expect(() => ProductName.create('A'.repeat(101))).toThrow(
        'ProductName must be at most 100 characters',
      );
    });
  });

  describe('equals()', () => {
    it('returns true for the same name value', () => {
      const a = ProductName.create('Laptop');
      const b = ProductName.create('Laptop');
      expect(a.equals(b)).toBe(true);
    });

    it('returns false for different names', () => {
      const a = ProductName.create('Laptop');
      const b = ProductName.create('Desktop');
      expect(a.equals(b)).toBe(false);
    });
  });
});

import { Sku } from './sku.vo';

describe('Sku', () => {
  describe('create()', () => {
    it('accepts a valid SKU', () => {
      const sku = Sku.create('LAPTOP-001');
      expect(sku.value).toBe('LAPTOP-001');
    });

    it('accepts minimum length SKU (3 chars)', () => {
      const sku = Sku.create('ABC');
      expect(sku.value).toBe('ABC');
    });

    it('accepts maximum length SKU (20 chars)', () => {
      const sku = Sku.create('A'.repeat(20));
      expect(sku.value).toBe('A'.repeat(20));
    });

    it('auto-uppercases lowercase input', () => {
      const sku = Sku.create('laptop-001');
      expect(sku.value).toBe('LAPTOP-001');
    });

    it('trims surrounding whitespace', () => {
      const sku = Sku.create('  PROD-001  ');
      expect(sku.value).toBe('PROD-001');
    });

    it('throws when SKU is too short (2 chars)', () => {
      expect(() => Sku.create('AB')).toThrow('SKU must be 3-20 characters');
    });

    it('throws when SKU exceeds 20 characters', () => {
      expect(() => Sku.create('A'.repeat(21))).toThrow('SKU must be 3-20 characters');
    });

    it('throws when SKU contains spaces', () => {
      expect(() => Sku.create('PROD 001')).toThrow('SKU must be 3-20 characters');
    });

    it('throws when SKU contains special characters', () => {
      expect(() => Sku.create('PROD@001')).toThrow('SKU must be 3-20 characters');
    });

    it('throws when SKU is empty', () => {
      expect(() => Sku.create('')).toThrow('SKU is required');
    });
  });

  describe('equals()', () => {
    it('returns true for the same SKU', () => {
      const a = Sku.create('PROD-001');
      const b = Sku.create('PROD-001');
      expect(a.equals(b)).toBe(true);
    });

    it('returns false for different SKUs', () => {
      const a = Sku.create('PROD-001');
      const b = Sku.create('PROD-002');
      expect(a.equals(b)).toBe(false);
    });
  });
});

import { ProductDescription } from './product-description.vo';

describe('ProductDescription', () => {
  describe('create()', () => {
    it('accepts a standard description', () => {
      const desc = ProductDescription.create('A great product.');
      expect(desc.value).toBe('A great product.');
    });

    it('accepts an empty string', () => {
      const desc = ProductDescription.create('');
      expect(desc.value).toBe('');
    });

    it('falls back to empty string when given undefined', () => {
      const desc = ProductDescription.create(undefined as unknown as string);
      expect(desc.value).toBe('');
    });

    it('accepts exactly 1000 characters', () => {
      const long = 'A'.repeat(1000);
      const desc = ProductDescription.create(long);
      expect(desc.value).toBe(long);
    });

    it('throws when description exceeds 1000 characters', () => {
      expect(() => ProductDescription.create('A'.repeat(1001))).toThrow(
        'ProductDescription must be at most 1000 characters',
      );
    });
  });

  describe('equals()', () => {
    it('returns true for equal descriptions', () => {
      const a = ProductDescription.create('Same');
      const b = ProductDescription.create('Same');
      expect(a.equals(b)).toBe(true);
    });

    it('returns false for different descriptions', () => {
      const a = ProductDescription.create('One');
      const b = ProductDescription.create('Two');
      expect(a.equals(b)).toBe(false);
    });
  });
});

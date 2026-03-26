import { Stock } from './stock.vo';

describe('Stock', () => {
  describe('create()', () => {
    it('accepts zero', () => {
      const stock = Stock.create(0);
      expect(stock.value).toBe(0);
    });

    it('accepts a positive integer', () => {
      const stock = Stock.create(100);
      expect(stock.value).toBe(100);
    });

    it('throws when stock is negative', () => {
      expect(() => Stock.create(-1)).toThrow('Stock cannot be negative');
    });

    it('throws when stock is a float', () => {
      expect(() => Stock.create(1.5)).toThrow('Stock must be an integer');
    });

    it('throws when stock is null', () => {
      expect(() => Stock.create(null as unknown as number)).toThrow('Stock value is required');
    });

    it('throws when stock is undefined', () => {
      expect(() => Stock.create(undefined as unknown as number)).toThrow('Stock value is required');
    });
  });

  describe('isAvailable()', () => {
    it('returns true when stock is greater than 0', () => {
      const stock = Stock.create(1);
      expect(stock.isAvailable()).toBe(true);
    });

    it('returns false when stock is 0', () => {
      const stock = Stock.create(0);
      expect(stock.isAvailable()).toBe(false);
    });
  });

  describe('equals()', () => {
    it('returns true for equal stock values', () => {
      const a = Stock.create(10);
      const b = Stock.create(10);
      expect(a.equals(b)).toBe(true);
    });

    it('returns false for different values', () => {
      const a = Stock.create(10);
      const b = Stock.create(20);
      expect(a.equals(b)).toBe(false);
    });
  });
});

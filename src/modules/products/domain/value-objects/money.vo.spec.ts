import { Money } from './money.vo';

describe('Money', () => {
  describe('create()', () => {
    it('creates with valid amount and currency', () => {
      const money = Money.create(99.99, 'USD');
      expect(money.amount).toBe(99.99);
      expect(money.currency).toBe('USD');
    });

    it('accepts zero amount', () => {
      const money = Money.create(0, 'EUR');
      expect(money.amount).toBe(0);
    });

    it('uppercases the currency', () => {
      const money = Money.create(10, 'usd');
      expect(money.currency).toBe('USD');
    });

    it('throws when amount is negative', () => {
      expect(() => Money.create(-1, 'USD')).toThrow('Money amount cannot be negative');
    });

    it('throws when currency is not 3 letters', () => {
      expect(() => Money.create(10, 'US')).toThrow(
        'Currency must be a valid 3-letter ISO code',
      );
    });

    it('throws when currency is 4 letters', () => {
      expect(() => Money.create(10, 'USDD')).toThrow(
        'Currency must be a valid 3-letter ISO code',
      );
    });

    it('throws when currency is empty', () => {
      expect(() => Money.create(10, '')).toThrow(
        'Currency must be a valid 3-letter ISO code',
      );
    });

    it('throws when amount is null', () => {
      expect(() => Money.create(null as unknown as number, 'USD')).toThrow('Money amount is required');
    });

    it('throws when amount is undefined', () => {
      expect(() => Money.create(undefined as unknown as number, 'USD')).toThrow('Money amount is required');
    });
  });

  describe('equals()', () => {
    it('returns true for same amount and currency', () => {
      const a = Money.create(100, 'USD');
      const b = Money.create(100, 'USD');
      expect(a.equals(b)).toBe(true);
    });

    it('returns false for different amounts', () => {
      const a = Money.create(100, 'USD');
      const b = Money.create(200, 'USD');
      expect(a.equals(b)).toBe(false);
    });

    it('returns false for different currencies', () => {
      const a = Money.create(100, 'USD');
      const b = Money.create(100, 'EUR');
      expect(a.equals(b)).toBe(false);
    });
  });
});

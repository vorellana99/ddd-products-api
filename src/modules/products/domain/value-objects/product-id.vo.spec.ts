import { ProductId } from './product-id.vo';

describe('ProductId', () => {
  describe('create()', () => {
    it('accepts a valid UUID v4', () => {
      const id = ProductId.create('a3bb189e-8bf9-3888-9912-ace4e6543002');
      expect(id.value).toBe('a3bb189e-8bf9-3888-9912-ace4e6543002');
    });

    it('throws when given a non-UUID string', () => {
      expect(() => ProductId.create('not-a-uuid')).toThrow(
        'ProductId must be a valid UUID',
      );
    });

    it('throws when given an empty string', () => {
      expect(() => ProductId.create('')).toThrow('ProductId must be a valid UUID');
    });
  });

  describe('generate()', () => {
    it('generates a valid UUID', () => {
      const id = ProductId.generate();
      expect(id.value).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
      );
    });

    it('generates unique IDs on consecutive calls', () => {
      const id1 = ProductId.generate();
      const id2 = ProductId.generate();
      expect(id1.value).not.toBe(id2.value);
    });
  });

  describe('equals()', () => {
    it('returns true for equal UUIDs', () => {
      const a = ProductId.create('a3bb189e-8bf9-3888-9912-ace4e6543002');
      const b = ProductId.create('a3bb189e-8bf9-3888-9912-ace4e6543002');
      expect(a.equals(b)).toBe(true);
    });

    it('returns false for different UUIDs', () => {
      const a = ProductId.generate();
      const b = ProductId.generate();
      expect(a.equals(b)).toBe(false);
    });

    it('returns false when compared to null', () => {
      const a = ProductId.generate();
      expect(a.equals(null as any)).toBe(false);
    });

    it('returns false when compared to undefined', () => {
      const a = ProductId.generate();
      expect(a.equals(undefined as any)).toBe(false);
    });
  });
});

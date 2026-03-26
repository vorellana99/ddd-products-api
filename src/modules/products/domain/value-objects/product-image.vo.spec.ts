import { ProductImage } from './product-image.vo';

describe('ProductImage', () => {
  describe('create()', () => {
    it('creates with a valid URL and altText', () => {
      const image = ProductImage.create(
        'https://example.com/image.jpg',
        'Front view',
      );
      expect(image.url).toBe('https://example.com/image.jpg');
      expect(image.altText).toBe('Front view');
    });

    it('throws when URL is not a valid URL', () => {
      expect(() => ProductImage.create('not-a-url', 'alt')).toThrow(
        'ProductImage url must be a valid URL',
      );
    });

    it('throws when URL is empty', () => {
      expect(() => ProductImage.create('', 'alt')).toThrow(
        'ProductImage url is required',
      );
    });

    it('throws when altText is empty', () => {
      expect(() =>
        ProductImage.create('https://example.com/img.jpg', ''),
      ).toThrow('ProductImage altText is required');
    });

    it('throws when altText is whitespace only', () => {
      expect(() =>
        ProductImage.create('https://example.com/img.jpg', '   '),
      ).toThrow('ProductImage altText is required');
    });
  });

  describe('equals()', () => {
    it('returns true for identical url and altText', () => {
      const a = ProductImage.create('https://example.com/img.jpg', 'alt');
      const b = ProductImage.create('https://example.com/img.jpg', 'alt');
      expect(a.equals(b)).toBe(true);
    });

    it('returns false for different url', () => {
      const a = ProductImage.create('https://example.com/a.jpg', 'alt');
      const b = ProductImage.create('https://example.com/b.jpg', 'alt');
      expect(a.equals(b)).toBe(false);
    });

    it('returns false for different altText', () => {
      const a = ProductImage.create('https://example.com/img.jpg', 'alt A');
      const b = ProductImage.create('https://example.com/img.jpg', 'alt B');
      expect(a.equals(b)).toBe(false);
    });
  });
});

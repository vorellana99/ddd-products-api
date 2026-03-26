import { ValueObject } from '@shared/domain/value-object.base';

export interface ProductImageProps {
  url: string;
  altText: string;
}

export class ProductImage extends ValueObject<ProductImageProps> {
  protected validate(props: ProductImageProps): void {
    if (!props.url || props.url.trim().length === 0) {
      throw new Error('ProductImage url is required');
    }
    try {
      new URL(props.url);
    } catch {
      throw new Error(`ProductImage url must be a valid URL, received: "${props.url}"`);
    }
    if (!props.altText || props.altText.trim().length === 0) {
      throw new Error('ProductImage altText is required');
    }
  }

  get url(): string {
    return this._value.url;
  }

  get altText(): string {
    return this._value.altText;
  }

  static create(url: string, altText: string): ProductImage {
    return new ProductImage({ url, altText });
  }
}

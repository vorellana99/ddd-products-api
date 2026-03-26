import { ProductCategoryEnum } from '../../domain/value-objects/product-category.vo';
import { ProductStatusEnum } from '../../domain/value-objects/product-status.vo';

export const EXAMPLE_UUID = 'a3bb189e-8bf9-3888-9912-ace4e6543002';

// ─── Field-level metadata (used in @ApiProperty spreads) ─────────────────────
// No explicit type annotation — TypeScript infers the shape so class constructors
// passed via `type:` in the DTO are not constrained to the string-literal overloads.

export const FIELD = {
  id: {
    example: EXAMPLE_UUID,
    description: 'Product UUID',
  },
  name: {
    example: 'Gaming Laptop Pro',
    description: 'Product name (2–100 characters)',
  },
  description: {
    example: 'High-performance gaming laptop with RTX 4090 GPU, 32GB RAM and 1TB NVMe SSD.',
    description: 'Detailed product description (max 1000 characters)',
  },
  priceAmount: {
    example: 1299.99,
    description: 'Price amount — must be a positive number',
  },
  priceCurrency: {
    example: 'USD',
    description: '3-letter ISO 4217 currency code',
  },
  priceObject: {
    example: { amount: 1299.99, currency: 'USD' },
    description: 'Product price with currency',
  },
  stock: {
    example: 50,
    description: 'Available stock quantity — must be a non-negative integer',
  },
  sku: {
    example: 'LAPTOP-PRO-001',
    description: 'Stock Keeping Unit — uppercase alphanumeric + hyphens, 3–20 characters',
  },
  category: {
    enum: ProductCategoryEnum,
    example: ProductCategoryEnum.ELECTRONICS,
    description: 'Product category',
  },
  status: {
    enum: ProductStatusEnum,
    example: ProductStatusEnum.ACTIVE,
    description: 'Current product status',
  },
  imageUrl: {
    example: 'https://example.com/images/laptop-front.jpg',
    description: 'Publicly accessible image URL',
  },
  imageAltText: {
    example: 'Gaming laptop front view',
    description: 'Descriptive alt text for accessibility',
  },
  images: {
    example: [
      { url: 'https://example.com/images/laptop-front.jpg', altText: 'Gaming laptop front view' },
      { url: 'https://example.com/images/laptop-side.jpg', altText: 'Gaming laptop side view' },
    ],
  },
  createdAt: { example: '2026-03-26T00:00:00.000Z' },
  updatedAt: { example: '2026-03-26T12:00:00.000Z' },
  deletedAt: { example: null, nullable: true },
  total:  { example: 42,  description: 'Total number of products (excluding deleted)' },
  limit:  { example: 10,  description: 'Number of results per page' },
  offset: { example: 0,   description: 'Number of results skipped' },
};

// ─── Error response bodies ────────────────────────────────────────────────────

export const ERROR = {
  validation: {
    example: {
      statusCode: 400,
      message: ['name must be longer than or equal to 2 characters'],
      error: 'Bad Request',
    },
  },
  notFound: {
    example: {
      statusCode: 404,
      error: 'Not Found',
      message: `Product with id "${EXAMPLE_UUID}" not found`,
    },
  },
  conflict: {
    example: {
      statusCode: 409,
      error: 'Conflict',
      message: 'Product with SKU "LAPTOP-PRO-001" already exists',
    },
  },
  domain: {
    example: {
      statusCode: 422,
      error: 'Unprocessable Entity',
      message: 'SKU must be 3-20 characters, uppercase alphanumeric and hyphens only',
    },
  },
  domainStock: {
    example: {
      statusCode: 422,
      error: 'Unprocessable Entity',
      message: 'Stock cannot be negative',
    },
  },
};

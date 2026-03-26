import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { createTestApp } from '../helpers/app.setup';
import { createPrismaMock, PrismaMock } from '../helpers/prisma.mock';

const VALID_UUID = 'a3bb189e-8bf9-3888-9912-ace4e6543002';

const rawProduct = {
  id: VALID_UUID,
  name: 'Gaming Laptop',
  description: 'High-end gaming laptop',
  priceAmount: 1299.99,
  currency: 'USD',
  stock: 50,
  sku: 'LAPTOP-001',
  category: 'ELECTRONICS',
  status: 'ACTIVE',
  images: [{ url: 'https://example.com/img.jpg', altText: 'Laptop view' }],
  createdAt: new Date('2026-03-26T00:00:00.000Z'),
  updatedAt: new Date('2026-03-26T00:00:00.000Z'),
  deletedAt: null,
};

const validCreateBody = {
  name: 'Gaming Laptop',
  description: 'High-end gaming laptop',
  price: { amount: 1299.99, currency: 'USD' },
  stock: 50,
  sku: 'LAPTOP-001',
  category: 'ELECTRONICS',
  images: [{ url: 'https://example.com/img.jpg', altText: 'Laptop view' }],
};

describe('ProductController (E2E)', () => {
  let app: INestApplication;
  let prisma: PrismaMock;

  beforeAll(async () => {
    prisma = createPrismaMock();
    app = await createTestApp(prisma);
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // ─── POST /api/v1/products ────────────────────────────────────────────────

  describe('POST /api/v1/products', () => {
    it('201 — creates a product with valid body', async () => {
      prisma.product.findFirst.mockResolvedValue(null);
      prisma.product.upsert.mockResolvedValue(undefined);

      const res = await request(app.getHttpServer())
        .post('/api/v1/products')
        .send(validCreateBody)
        .expect(201);

      expect(res.body.name).toBe('Gaming Laptop');
      expect(res.body.sku).toBe('LAPTOP-001');
      expect(res.body.status).toBe('ACTIVE');
      expect(res.body.price).toEqual({ amount: 1299.99, currency: 'USD' });
      expect(res.body.id).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
      );
    });

    it('400 — missing required field (name)', async () => {
      const { name, ...body } = validCreateBody;

      const res = await request(app.getHttpServer())
        .post('/api/v1/products')
        .send(body)
        .expect(400);

      expect(res.body.statusCode).toBe(400);
    });

    it('400 — rejects unknown fields (whitelist)', async () => {
      await request(app.getHttpServer())
        .post('/api/v1/products')
        .send({ ...validCreateBody, unknownField: 'x' })
        .expect(400);
    });

    it('400 — invalid category enum', async () => {
      await request(app.getHttpServer())
        .post('/api/v1/products')
        .send({ ...validCreateBody, category: 'INVALID_CATEGORY' })
        .expect(400);
    });

    it('409 — SKU already exists', async () => {
      prisma.product.findFirst.mockResolvedValue(rawProduct);

      const res = await request(app.getHttpServer())
        .post('/api/v1/products')
        .send(validCreateBody)
        .expect(409);

      expect(res.body.error).toBe('Conflict');
      expect(res.body.message).toContain('LAPTOP-001');
    });
  });

  // ─── GET /api/v1/products ─────────────────────────────────────────────────

  describe('GET /api/v1/products', () => {
    it('200 — returns paginated list', async () => {
      prisma.product.count.mockResolvedValue(1);
      prisma.product.findMany.mockResolvedValue([rawProduct]);

      const res = await request(app.getHttpServer())
        .get('/api/v1/products')
        .expect(200);

      expect(res.body.data).toHaveLength(1);
      expect(res.body.total).toBe(1);
      expect(res.body.limit).toBe(10);
      expect(res.body.offset).toBe(0);
    });

    it('200 — respects limit and offset query params', async () => {
      prisma.product.count.mockResolvedValue(0);
      prisma.product.findMany.mockResolvedValue([]);

      const res = await request(app.getHttpServer())
        .get('/api/v1/products?limit=5&offset=20')
        .expect(200);

      expect(res.body.limit).toBe(5);
      expect(res.body.offset).toBe(20);
      expect(res.body.data).toHaveLength(0);
    });
  });

  // ─── GET /api/v1/products/:id ─────────────────────────────────────────────

  describe('GET /api/v1/products/:id', () => {
    it('200 — returns the product', async () => {
      prisma.product.findUnique.mockResolvedValue(rawProduct);

      const res = await request(app.getHttpServer())
        .get(`/api/v1/products/${VALID_UUID}`)
        .expect(200);

      expect(res.body.id).toBe(VALID_UUID);
      expect(res.body.name).toBe('Gaming Laptop');
      expect(res.body.stock).toBe(50);
    });

    it('404 — product not found', async () => {
      prisma.product.findUnique.mockResolvedValue(null);

      const res = await request(app.getHttpServer())
        .get(`/api/v1/products/${VALID_UUID}`)
        .expect(404);

      expect(res.body.error).toBe('Not Found');
    });

    it('404 — soft-deleted product', async () => {
      prisma.product.findUnique.mockResolvedValue({
        ...rawProduct,
        deletedAt: new Date(),
      });

      await request(app.getHttpServer())
        .get(`/api/v1/products/${VALID_UUID}`)
        .expect(404);
    });
  });

  // ─── PUT /api/v1/products/:id ─────────────────────────────────────────────

  describe('PUT /api/v1/products/:id', () => {
    it('200 — updates and returns the product', async () => {
      prisma.product.findUnique.mockResolvedValue(rawProduct);
      prisma.product.upsert.mockResolvedValue(undefined);

      const res = await request(app.getHttpServer())
        .put(`/api/v1/products/${VALID_UUID}`)
        .send({ name: 'Updated Laptop', stock: 99 })
        .expect(200);

      expect(res.body.name).toBe('Updated Laptop');
      expect(res.body.stock).toBe(99);
    });

    it('404 — product not found', async () => {
      prisma.product.findUnique.mockResolvedValue(null);

      await request(app.getHttpServer())
        .put(`/api/v1/products/${VALID_UUID}`)
        .send({ name: 'Updated' })
        .expect(404);
    });

    it('400 — name too short', async () => {
      await request(app.getHttpServer())
        .put(`/api/v1/products/${VALID_UUID}`)
        .send({ name: 'X' })
        .expect(400);
    });

    it('400 — rejects unknown fields (whitelist)', async () => {
      await request(app.getHttpServer())
        .put(`/api/v1/products/${VALID_UUID}`)
        .send({ unknownField: 'x' })
        .expect(400);
    });
  });

  // ─── DELETE /api/v1/products/:id ──────────────────────────────────────────

  describe('DELETE /api/v1/products/:id', () => {
    it('204 — soft-deletes the product', async () => {
      prisma.product.findUnique.mockResolvedValue(rawProduct);
      prisma.product.upsert.mockResolvedValue(undefined);

      await request(app.getHttpServer())
        .delete(`/api/v1/products/${VALID_UUID}`)
        .expect(204);
    });

    it('404 — product not found', async () => {
      prisma.product.findUnique.mockResolvedValue(null);

      const res = await request(app.getHttpServer())
        .delete(`/api/v1/products/${VALID_UUID}`)
        .expect(404);

      expect(res.body.error).toBe('Not Found');
    });

    it('404 — already soft-deleted product', async () => {
      prisma.product.findUnique.mockResolvedValue({
        ...rawProduct,
        deletedAt: new Date(),
      });

      await request(app.getHttpServer())
        .delete(`/api/v1/products/${VALID_UUID}`)
        .expect(404);
    });
  });
});

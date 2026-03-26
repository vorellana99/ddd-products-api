import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { createTestApp } from '../helpers/app.setup';
import { createPrismaMock, PrismaMock } from '../helpers/prisma.mock';

const VALID_UUID = 'b5cc289e-9bf9-4888-ab12-bce4e7654103';

const rawCategory = {
  id: VALID_UUID,
  name: 'Electronics',
  description: 'Electronic devices',
  isActive: true,
  createdAt: new Date('2026-03-26T00:00:00.000Z'),
  updatedAt: new Date('2026-03-26T00:00:00.000Z'),
  deletedAt: null,
};

describe('CategoryController (E2E)', () => {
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

  // ─── POST /api/v1/categories ──────────────────────────────────────────────

  describe('POST /api/v1/categories', () => {
    it('201 — creates a category with valid body', async () => {
      prisma.category.findFirst.mockResolvedValue(null);
      prisma.category.upsert.mockResolvedValue(undefined);

      const res = await request(app.getHttpServer())
        .post('/api/v1/categories')
        .send({ name: 'Electronics', description: 'Electronic devices' })
        .expect(201);

      expect(res.body.name).toBe('Electronics');
      expect(res.body.description).toBe('Electronic devices');
      expect(res.body.isActive).toBe(true);
      expect(res.body.id).toBeDefined();
    });

    it('201 — creates a category without description', async () => {
      prisma.category.findFirst.mockResolvedValue(null);
      prisma.category.upsert.mockResolvedValue(undefined);

      const res = await request(app.getHttpServer())
        .post('/api/v1/categories')
        .send({ name: 'Sports' })
        .expect(201);

      expect(res.body.description).toBe('');
    });

    it('400 — missing required field (name)', async () => {
      const res = await request(app.getHttpServer())
        .post('/api/v1/categories')
        .send({ description: 'No name provided' })
        .expect(400);

      expect(res.body.statusCode).toBe(400);
    });

    it('400 — name too short', async () => {
      await request(app.getHttpServer())
        .post('/api/v1/categories')
        .send({ name: 'X' })
        .expect(400);
    });

    it('400 — rejects unknown fields (whitelist)', async () => {
      await request(app.getHttpServer())
        .post('/api/v1/categories')
        .send({ name: 'Books', unknownField: 'x' })
        .expect(400);
    });

    it('409 — name already exists', async () => {
      prisma.category.findFirst.mockResolvedValue(rawCategory);

      const res = await request(app.getHttpServer())
        .post('/api/v1/categories')
        .send({ name: 'Electronics' })
        .expect(409);

      expect(res.body.error).toBe('Conflict');
      expect(res.body.message).toContain('Electronics');
    });
  });

  // ─── GET /api/v1/categories ───────────────────────────────────────────────

  describe('GET /api/v1/categories', () => {
    it('200 — returns paginated list', async () => {
      prisma.category.count.mockResolvedValue(1);
      prisma.category.findMany.mockResolvedValue([rawCategory]);

      const res = await request(app.getHttpServer())
        .get('/api/v1/categories')
        .expect(200);

      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].name).toBe('Electronics');
      expect(res.body.total).toBe(1);
      expect(res.body.limit).toBe(10);
      expect(res.body.offset).toBe(0);
    });

    it('200 — respects limit and offset query params', async () => {
      prisma.category.count.mockResolvedValue(0);
      prisma.category.findMany.mockResolvedValue([]);

      const res = await request(app.getHttpServer())
        .get('/api/v1/categories?limit=5&offset=15')
        .expect(200);

      expect(res.body.limit).toBe(5);
      expect(res.body.offset).toBe(15);
    });

    it('200 — returns empty list when no categories exist', async () => {
      prisma.category.count.mockResolvedValue(0);
      prisma.category.findMany.mockResolvedValue([]);

      const res = await request(app.getHttpServer())
        .get('/api/v1/categories')
        .expect(200);

      expect(res.body.data).toHaveLength(0);
      expect(res.body.total).toBe(0);
    });
  });

  // ─── GET /api/v1/categories/:id ───────────────────────────────────────────

  describe('GET /api/v1/categories/:id', () => {
    it('200 — returns the category', async () => {
      prisma.category.findUnique.mockResolvedValue(rawCategory);

      const res = await request(app.getHttpServer())
        .get(`/api/v1/categories/${VALID_UUID}`)
        .expect(200);

      expect(res.body.id).toBe(VALID_UUID);
      expect(res.body.name).toBe('Electronics');
      expect(res.body.isActive).toBe(true);
    });

    it('404 — category not found', async () => {
      prisma.category.findUnique.mockResolvedValue(null);

      const res = await request(app.getHttpServer())
        .get(`/api/v1/categories/${VALID_UUID}`)
        .expect(404);

      expect(res.body.error).toBe('Not Found');
    });

    it('404 — soft-deleted category', async () => {
      prisma.category.findUnique.mockResolvedValue({
        ...rawCategory,
        deletedAt: new Date(),
      });

      await request(app.getHttpServer())
        .get(`/api/v1/categories/${VALID_UUID}`)
        .expect(404);
    });
  });

  // ─── PUT /api/v1/categories/:id ───────────────────────────────────────────

  describe('PUT /api/v1/categories/:id', () => {
    it('200 — updates and returns the category', async () => {
      prisma.category.findUnique.mockResolvedValue(rawCategory);
      prisma.category.upsert.mockResolvedValue(undefined);

      const res = await request(app.getHttpServer())
        .put(`/api/v1/categories/${VALID_UUID}`)
        .send({ name: 'Tech', description: 'Updated description' })
        .expect(200);

      expect(res.body.name).toBe('Tech');
      expect(res.body.description).toBe('Updated description');
    });

    it('200 — partial update (only description)', async () => {
      prisma.category.findUnique.mockResolvedValue(rawCategory);
      prisma.category.upsert.mockResolvedValue(undefined);

      const res = await request(app.getHttpServer())
        .put(`/api/v1/categories/${VALID_UUID}`)
        .send({ description: 'New description only' })
        .expect(200);

      expect(res.body.name).toBe('Electronics');
      expect(res.body.description).toBe('New description only');
    });

    it('404 — category not found', async () => {
      prisma.category.findUnique.mockResolvedValue(null);

      await request(app.getHttpServer())
        .put(`/api/v1/categories/${VALID_UUID}`)
        .send({ name: 'Updated' })
        .expect(404);
    });

    it('400 — name too short', async () => {
      await request(app.getHttpServer())
        .put(`/api/v1/categories/${VALID_UUID}`)
        .send({ name: 'X' })
        .expect(400);
    });
  });

  // ─── DELETE /api/v1/categories/:id ────────────────────────────────────────

  describe('DELETE /api/v1/categories/:id', () => {
    it('204 — soft-deletes the category', async () => {
      prisma.category.findUnique.mockResolvedValue(rawCategory);
      prisma.category.upsert.mockResolvedValue(undefined);

      await request(app.getHttpServer())
        .delete(`/api/v1/categories/${VALID_UUID}`)
        .expect(204);
    });

    it('404 — category not found', async () => {
      prisma.category.findUnique.mockResolvedValue(null);

      const res = await request(app.getHttpServer())
        .delete(`/api/v1/categories/${VALID_UUID}`)
        .expect(404);

      expect(res.body.error).toBe('Not Found');
    });

    it('404 — already soft-deleted category', async () => {
      prisma.category.findUnique.mockResolvedValue({
        ...rawCategory,
        deletedAt: new Date(),
      });

      await request(app.getHttpServer())
        .delete(`/api/v1/categories/${VALID_UUID}`)
        .expect(404);
    });
  });
});

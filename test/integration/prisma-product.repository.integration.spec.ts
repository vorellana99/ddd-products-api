import { PrismaClient } from '@prisma/client';
import { PrismaService } from '../../src/shared/infrastructure/prisma/prisma.service';
import { PrismaProductRepository } from '../../src/modules/products/infrastructure/persistence/prisma-product.repository';
import { Product } from '../../src/modules/products/domain/aggregates/product.aggregate';
import { ProductName } from '../../src/modules/products/domain/value-objects/product-name.vo';
import { ProductDescription } from '../../src/modules/products/domain/value-objects/product-description.vo';
import { Money } from '../../src/modules/products/domain/value-objects/money.vo';
import { Stock } from '../../src/modules/products/domain/value-objects/stock.vo';
import { Sku } from '../../src/modules/products/domain/value-objects/sku.vo';
import { ProductCategory, ProductCategoryEnum } from '../../src/modules/products/domain/value-objects/product-category.vo';
import { ProductImage } from '../../src/modules/products/domain/value-objects/product-image.vo';
import { ProductId } from '../../src/modules/products/domain/value-objects/product-id.vo';

// PrismaClient is cast as PrismaService — compatible because PrismaService extends PrismaClient
function makePrismaService(url: string): PrismaService {
  return new PrismaClient({
    datasources: { db: { url } },
  }) as unknown as PrismaService;
}

const makeProduct = (sku = 'LAPTOP-001'): Product =>
  Product.create({
    name: ProductName.create('Gaming Laptop'),
    description: ProductDescription.create('High-end gaming laptop'),
    price: Money.create(1299.99, 'USD'),
    stock: Stock.create(50),
    sku: Sku.create(sku),
    category: ProductCategory.create(ProductCategoryEnum.ELECTRONICS),
    images: [ProductImage.create('https://example.com/img.jpg', 'Laptop view')],
  });

describe('PrismaProductRepository (Integration)', () => {
  let prisma: PrismaService;
  let repository: PrismaProductRepository;

  beforeAll(async () => {
    prisma = makePrismaService(process.env.DATABASE_URL_TEST!);
    await (prisma as unknown as PrismaClient).$connect();
    repository = new PrismaProductRepository(prisma);
  });

  afterAll(async () => {
    await (prisma as unknown as PrismaClient).$disconnect();
  });

  beforeEach(async () => {
    await prisma.product.deleteMany();
  });

  // ─── save() + findById() ──────────────────────────────────────────────────

  describe('save() + findById()', () => {
    it('persists a new product and retrieves it by id', async () => {
      const product = makeProduct();
      await repository.save(product);

      const found = await repository.findById(product.id);

      expect(found).not.toBeNull();
      expect(found!.id.value).toBe(product.id.value);
      expect(found!.name.value).toBe('Gaming Laptop');
      expect(found!.price.amount).toBe(1299.99);
      expect(found!.price.currency).toBe('USD');
      expect(found!.stock.value).toBe(50);
      expect(found!.sku.value).toBe('LAPTOP-001');
      expect(found!.category.value).toBe(ProductCategoryEnum.ELECTRONICS);
      expect(found!.images).toHaveLength(1);
      expect(found!.images[0].url).toBe('https://example.com/img.jpg');
      expect(found!.deletedAt).toBeNull();
    });

    it('updates an existing product on second save', async () => {
      const product = makeProduct();
      await repository.save(product);

      product.update({ stock: Stock.create(99) });
      await repository.save(product);

      const found = await repository.findById(product.id);
      expect(found!.stock.value).toBe(99);
    });

    it('returns null when product does not exist', async () => {
      const id = ProductId.generate();
      const result = await repository.findById(id);
      expect(result).toBeNull();
    });
  });

  // ─── findBySku() ─────────────────────────────────────────────────────────

  describe('findBySku()', () => {
    it('returns the product by SKU', async () => {
      const product = makeProduct('PROD-SKU-01');
      await repository.save(product);

      const found = await repository.findBySku(Sku.create('PROD-SKU-01'));

      expect(found).not.toBeNull();
      expect(found!.sku.value).toBe('PROD-SKU-01');
    });

    it('returns null for non-existent SKU', async () => {
      const result = await repository.findBySku(Sku.create('NONE-001'));
      expect(result).toBeNull();
    });

    it('returns null for soft-deleted product', async () => {
      const product = makeProduct('DELETED-001');
      await repository.save(product);

      product.softDelete();
      await repository.save(product);

      const result = await repository.findBySku(Sku.create('DELETED-001'));
      expect(result).toBeNull();
    });
  });

  // ─── findAll() ───────────────────────────────────────────────────────────

  describe('findAll()', () => {
    it('returns an empty result when no products exist', async () => {
      const result = await repository.findAll({ limit: 10, offset: 0 });

      expect(result.data).toHaveLength(0);
      expect(result.total).toBe(0);
    });

    it('returns all non-deleted products', async () => {
      await repository.save(makeProduct('SKU-A01'));
      await repository.save(makeProduct('SKU-B02'));

      const result = await repository.findAll({ limit: 10, offset: 0 });

      expect(result.total).toBe(2);
      expect(result.data).toHaveLength(2);
    });

    it('excludes soft-deleted products from results and count', async () => {
      const active = makeProduct('ACTIVE-001');
      const deleted = makeProduct('DELETED-002');

      await repository.save(active);
      await repository.save(deleted);

      deleted.softDelete();
      await repository.save(deleted);

      const result = await repository.findAll({ limit: 10, offset: 0 });

      expect(result.total).toBe(1);
      expect(result.data[0].sku.value).toBe('ACTIVE-001');
    });

    it('respects limit', async () => {
      await repository.save(makeProduct('SKU-X01'));
      await repository.save(makeProduct('SKU-X02'));
      await repository.save(makeProduct('SKU-X03'));

      const result = await repository.findAll({ limit: 2, offset: 0 });

      expect(result.data).toHaveLength(2);
      expect(result.total).toBe(3);
      expect(result.limit).toBe(2);
    });

    it('respects offset', async () => {
      await repository.save(makeProduct('SKU-Y01'));
      await repository.save(makeProduct('SKU-Y02'));
      await repository.save(makeProduct('SKU-Y03'));

      const result = await repository.findAll({ limit: 10, offset: 2 });

      expect(result.data).toHaveLength(1);
      expect(result.offset).toBe(2);
    });
  });

  // ─── exists() ────────────────────────────────────────────────────────────

  describe('exists()', () => {
    it('returns true when the product exists and is not deleted', async () => {
      const product = makeProduct();
      await repository.save(product);

      const result = await repository.exists(product.id);
      expect(result).toBe(true);
    });

    it('returns false when the product does not exist', async () => {
      const result = await repository.exists(ProductId.generate());
      expect(result).toBe(false);
    });

    it('returns false when the product is soft-deleted', async () => {
      const product = makeProduct();
      await repository.save(product);

      product.softDelete();
      await repository.save(product);

      const result = await repository.exists(product.id);
      expect(result).toBe(false);
    });
  });
});

# Testing Strategy

## What is tested and why

| Layer | Test? | Reason |
|---|---|---|
| Domain — Value Objects / Entity / Aggregate | ✅ | Pure functions, zero dependencies |
| Application — Use Cases | ✅ | Mock the repository interface |
| Infrastructure — Mappers (toDomain / toPersistence) | ✅ | Pure transformation functions |
| Presentation — Response Mappers | ✅ | Pure transformation functions |
| Shared — GlobalExceptionFilter | ✅ | Core HTTP contract, mockable host |
| Controllers | ❌ | Delegation-only; covered by E2E |
| Prisma Repositories | ❌ | Need real DB — integration scope |
| DTOs / Swagger Decorators | ❌ | Metadata; verified by E2E |

---

## Test suite overview

| Layer | Files | Tests |
|---|---|---|
| Products — Value Objects (9 VOs) | 9 spec files | ~65 tests |
| Products — Use Cases (4 missing) | 4 spec files | ~20 tests |
| Products — Infrastructure Mapper | 1 spec file | 4 tests |
| Products — Presentation Mapper | 1 spec file | 5 tests |
| Category — Use Cases (5) | 5 spec files | ~20 tests |
| Category — Infrastructure Mapper | 1 spec file | 6 tests |
| Category — Presentation Mapper | 1 spec file | 5 tests |
| Shared — GlobalExceptionFilter | 1 spec file | 8 tests |
| **Pre-existing** | 3 spec files | 31 tests |
| **Total** | **26 suites** | **164 tests** |

---

## Spec file locations

### Products — Value Objects
```
src/modules/products/domain/value-objects/product-id.vo.spec.ts
src/modules/products/domain/value-objects/product-name.vo.spec.ts
src/modules/products/domain/value-objects/product-description.vo.spec.ts
src/modules/products/domain/value-objects/money.vo.spec.ts
src/modules/products/domain/value-objects/stock.vo.spec.ts
src/modules/products/domain/value-objects/sku.vo.spec.ts
src/modules/products/domain/value-objects/product-category.vo.spec.ts
src/modules/products/domain/value-objects/product-status.vo.spec.ts
src/modules/products/domain/value-objects/product-image.vo.spec.ts
```

### Products — Use Cases
```
src/modules/products/application/use-cases/get-product/get-product.use-case.spec.ts
src/modules/products/application/use-cases/list-products/list-products.use-case.spec.ts
src/modules/products/application/use-cases/update-product/update-product.use-case.spec.ts
src/modules/products/application/use-cases/delete-product/delete-product.use-case.spec.ts
```

### Products — Mappers
```
src/modules/products/infrastructure/persistence/product.mapper.spec.ts
src/modules/products/presentation/mappers/product-response.mapper.spec.ts
```

### Category — Use Cases
```
src/modules/category/application/use-cases/create-category/create-category.use-case.spec.ts
src/modules/category/application/use-cases/get-category/get-category.use-case.spec.ts
src/modules/category/application/use-cases/list-categories/list-categories.use-case.spec.ts
src/modules/category/application/use-cases/update-category/update-category.use-case.spec.ts
src/modules/category/application/use-cases/delete-category/delete-category.use-case.spec.ts
```

### Category — Mappers
```
src/modules/category/infrastructure/persistence/category.mapper.spec.ts
src/modules/category/presentation/mappers/category-response.mapper.spec.ts
```

### Shared
```
src/shared/filters/global-exception.filter.spec.ts
```

---

## Key patterns

### Repository mock factory
All use case tests use a typed mock factory — no NestJS DI container is needed:

```ts
const mockRepository = (): jest.Mocked<IProductRepository> => ({
  save: jest.fn(),
  findById: jest.fn(),
  findBySku: jest.fn(),
  findAll: jest.fn(),
  exists: jest.fn(),
});
```

### Use case instantiation
Use cases are instantiated directly, bypassing NestJS DI:

```ts
beforeEach(() => {
  repository = mockRepository();
  useCase = new CreateProductUseCase(repository);
});
```

### Domain entity factory helpers
Each use case spec defines a local `makeProduct()` / `makeCategory()` factory
that builds a valid domain object using `create()` or `reconstitute()`:

```ts
const makeProduct = (): Product =>
  Product.create({
    name: ProductName.create('Test Product'),
    // ...
  });
```

### GlobalExceptionFilter host mock
The filter relies on the Express `Response` chain. It is mocked without starting a server:

```ts
const buildHost = () => {
  const mockJson = jest.fn();
  const mockStatus = jest.fn().mockReturnValue({ json: mockJson });
  const mockResponse = { status: mockStatus };
  const mockSwitchToHttp = { getResponse: jest.fn().mockReturnValue(mockResponse) };
  const host = {
    switchToHttp: jest.fn().mockReturnValue(mockSwitchToHttp),
  } as unknown as ArgumentsHost;
  return { host, mockStatus, mockJson };
};
```

---

## Running the tests

```bash
# Run all tests
npm test

# Run with coverage report
npm run test:cov

# Watch mode during development
npm run test:watch

# Run a specific module
npx jest src/modules/products --no-coverage
npx jest src/modules/category --no-coverage
npx jest src/shared --no-coverage
```

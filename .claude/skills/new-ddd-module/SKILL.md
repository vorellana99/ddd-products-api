---
name: new-ddd-module
description: Genera un módulo NestJS DDD completo (entity/aggregate, repository, excepciones, 5 use cases, mapper, Prisma repository, controller, DTOs, Swagger decorators). Acepta el nombre del módulo y el estilo "strict" (con Aggregate, Value Objects y Domain Events) o "light" (con Entity simple y primitivos). Úsalo cuando el usuario quiera agregar un nuevo módulo de dominio al proyecto habitek backend.
user-invocable: true
allowed-tools:
  - Read
  - Write
  - Edit
  - Bash(npx tsc --noEmit)
  - Bash(npm test)
---

# /new-ddd-module — Genera un módulo NestJS DDD completo

## Argumentos

`$ARGUMENTS` = `<NombreModulo> [strict|light]`

Ejemplos:
```
/new-ddd-module Order strict
/new-ddd-module Supplier light
/new-ddd-module Warehouse
```

---

## Paso 1 — Parsear argumentos

Extrae de `$ARGUMENTS`:

- **`moduleName`**: primera palabra en cualquier case. Normaliza a:
  - `PascalCase` para clases e interfaces → `Order`, `ProductSupplier`
  - `kebab-case` para archivos y rutas → `order`, `product-supplier`
  - `SCREAMING_SNAKE_CASE` para el token del repositorio → `ORDER`, `PRODUCT_SUPPLIER`
  - `camelCase` para variables → `order`, `productSupplier`

- **`style`**: segunda palabra: `strict` o `light`. Si no está presente usa `AskUserQuestion`:
  > "¿Qué estilo DDD quieres usar?
  > - **strict** → Aggregate Root + Value Objects + Domain Events (como el módulo `products`)
  > - **light** → Entity simple con primitivos sin eventos (como el módulo `category`)"

---

## Paso 2 — Leer los patrones de referencia

Antes de generar cualquier archivo, lee el módulo de referencia para respetar los patrones exactos del proyecto.

**Si style = `light`**, lee estos archivos en paralelo:
- `src/modules/category/domain/entities/category.entity.ts`
- `src/modules/category/domain/repositories/category.repository.ts`
- `src/modules/category/domain/exceptions/category-not-found.exception.ts`
- `src/modules/category/domain/exceptions/category-already-exists.exception.ts`
- `src/modules/category/application/use-cases/create-category/create-category.use-case.ts`
- `src/modules/category/application/use-cases/update-category/update-category.use-case.ts`
- `src/modules/category/application/use-cases/delete-category/delete-category.use-case.ts`
- `src/modules/category/application/use-cases/get-category/get-category.use-case.ts`
- `src/modules/category/application/use-cases/list-categories/list-categories.use-case.ts`
- `src/modules/category/infrastructure/persistence/category.mapper.ts`
- `src/modules/category/infrastructure/persistence/prisma-category.repository.ts`
- `src/modules/category/presentation/controllers/category.controller.ts`
- `src/modules/category/presentation/dtos/create-category.dto.ts`
- `src/modules/category/presentation/dtos/update-category.dto.ts`
- `src/modules/category/presentation/dtos/category-response.dto.ts`
- `src/modules/category/presentation/mappers/category-response.mapper.ts`
- `src/modules/category/presentation/decorators/api-category.decorator.ts`
- `src/modules/category/presentation/docs/category-api.examples.ts`
- `src/modules/category/category.module.ts`

**Si style = `strict`**, lee estos archivos en paralelo:
- `src/modules/products/domain/aggregates/product.aggregate.ts`
- `src/modules/products/domain/value-objects/product-id.vo.ts`
- `src/modules/products/domain/value-objects/product-name.vo.ts`
- `src/modules/products/domain/events/product-created.event.ts`
- `src/modules/products/domain/events/product-updated.event.ts`
- `src/modules/products/domain/events/product-deleted.event.ts`
- `src/modules/products/domain/repositories/product.repository.ts`
- `src/modules/products/domain/exceptions/product-not-found.exception.ts`
- `src/modules/products/domain/exceptions/product-already-exists.exception.ts`
- `src/modules/products/infrastructure/persistence/product.mapper.ts`
- `src/modules/products/infrastructure/persistence/prisma-product.repository.ts`
- `src/modules/products/presentation/controllers/product.controller.ts`
- `src/modules/products/presentation/dtos/create-product.dto.ts`
- `src/modules/products/presentation/dtos/update-product.dto.ts`
- `src/modules/products/presentation/dtos/product-response.dto.ts`
- `src/modules/products/presentation/mappers/product-response.mapper.ts`
- `src/modules/products/presentation/decorators/api-product.decorator.ts`
- `src/modules/products/presentation/docs/product-api.examples.ts`
- `src/modules/products/products.module.ts`

Lee también siempre:
- `src/app.module.ts`
- `src/shared/domain/exceptions/domain.exception.ts`
- `src/shared/domain/exceptions/not-found.exception.ts`
- `src/shared/domain/exceptions/conflict.exception.ts`

---

## Paso 3 — Generar los archivos

Crea todos los archivos en `src/modules/<kebab-name>/` adaptando el patrón al nuevo módulo.

### Estructura para **light DDD**

```
src/modules/<name>/
  domain/
    entities/<name>.entity.ts
    repositories/<name>.repository.ts
    exceptions/<name>-not-found.exception.ts
    exceptions/<name>-already-exists.exception.ts
  application/use-cases/
    create-<name>/create-<name>.use-case.ts
    get-<name>/get-<name>.use-case.ts
    list-<name>s/list-<name>s.use-case.ts
    update-<name>/update-<name>.use-case.ts
    delete-<name>/delete-<name>.use-case.ts
  infrastructure/persistence/
    <name>.mapper.ts
    prisma-<name>.repository.ts
  presentation/
    controllers/<name>.controller.ts
    dtos/create-<name>.dto.ts
    dtos/update-<name>.dto.ts
    dtos/<name>-response.dto.ts
    mappers/<name>-response.mapper.ts
    decorators/api-<name>.decorator.ts
    docs/<name>-api.examples.ts
  <name>.module.ts
```

### Estructura adicional para **strict DDD** (reemplaza `entities/` por `aggregates/` e incluye):

```
  domain/
    aggregates/<name>.aggregate.ts
    value-objects/<name>-id.vo.ts
    value-objects/<name>-name.vo.ts          ← si aplica según el dominio
    events/<name>-created.event.ts
    events/<name>-updated.event.ts
    events/<name>-deleted.event.ts
    repositories/<name>.repository.ts
    exceptions/<name>-not-found.exception.ts
    exceptions/<name>-already-exists.exception.ts
```

---

## Paso 4 — Convenciones obligatorias

| Elemento | Convención |
|---|---|
| Token repositorio | `export const <NAME>_REPOSITORY = Symbol('I<Name>Repository');` |
| Excepción not found | extiende `DomainNotFoundException` |
| Excepción conflict | extiende `DomainConflictException` |
| Métodos del mapper | estáticos: `toDomain(raw)` y `toPersistence(entity)` |
| `save()` en Prisma repo | usa `upsert` con `where: { id }` |
| Finders activos | filtran siempre `deletedAt: null` |
| `findAll()` | usa `Promise.all([count, findMany])`, ordena por `createdAt: 'desc'` |
| Route base controller | `/<plural-kebab-name>` bajo el prefijo global `/api/v1` |
| Response DTO | incluye `id`, `createdAt`, `updatedAt`, `isActive`, `deletedAt` |
| Module binding | `{ provide: <NAME>_REPOSITORY, useClass: Prisma<Name>Repository }` |

---

## Paso 5 — Registrar en AppModule

Edita `src/app.module.ts` y agrega el nuevo `<Name>Module` al array `imports`.

---

## Paso 6 — Verificar tipos

Ejecuta:
```bash
npx tsc --noEmit
```

Si hay errores de tipos, corrígelos antes de continuar.

---

## Paso 7 — Resumen final

Muestra al usuario:

1. Lista de todos los archivos creados con sus rutas relativas
2. Recordatorio para agregar el modelo en Prisma:
   ```
   ⚠️  Falta agregar el modelo en prisma/schema.prisma y ejecutar:
       npm run prisma:migrate:dev --name add-<name>
   ```
3. Comando para correr los tests:
   ```
   npm test
   ```

> **Nota**: el skill NO modifica `prisma/schema.prisma` porque los campos del modelo dependen del dominio específico que el usuario definirá.

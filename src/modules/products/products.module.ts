import { Module } from '@nestjs/common';
import { ProductController } from './presentation/controllers/product.controller';
import { CreateProductUseCase } from './application/use-cases/create-product/create-product.use-case';
import { UpdateProductUseCase } from './application/use-cases/update-product/update-product.use-case';
import { DeleteProductUseCase } from './application/use-cases/delete-product/delete-product.use-case';
import { GetProductUseCase } from './application/use-cases/get-product/get-product.use-case';
import { ListProductsUseCase } from './application/use-cases/list-products/list-products.use-case';
import { PRODUCT_REPOSITORY } from './domain/repositories/product.repository';
import { PrismaProductRepository } from './infrastructure/persistence/prisma-product.repository';

@Module({
  controllers: [ProductController],
  providers: [
    // Use Cases
    CreateProductUseCase,
    UpdateProductUseCase,
    DeleteProductUseCase,
    GetProductUseCase,
    ListProductsUseCase,
    // Repository binding: interface token -> Prisma implementation
    {
      provide: PRODUCT_REPOSITORY,
      useClass: PrismaProductRepository,
    },
  ],
})
export class ProductsModule {}

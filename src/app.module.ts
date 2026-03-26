import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validate } from './config/app.config';
import { PrismaModule } from './shared/infrastructure/prisma/prisma.module';
import { ProductsModule } from './modules/products/products.module';
import { CategoryModule } from './modules/category/category.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate,
    }),
    PrismaModule,
    ProductsModule,
    CategoryModule,
  ],
})
export class AppModule {}

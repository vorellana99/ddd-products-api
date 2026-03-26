import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateProductUseCase } from '../../application/use-cases/create-product/create-product.use-case';
import { UpdateProductUseCase } from '../../application/use-cases/update-product/update-product.use-case';
import { DeleteProductUseCase } from '../../application/use-cases/delete-product/delete-product.use-case';
import { GetProductUseCase } from '../../application/use-cases/get-product/get-product.use-case';
import { ListProductsUseCase } from '../../application/use-cases/list-products/list-products.use-case';
import { CreateProductDto } from '../dtos/create-product.dto';
import { UpdateProductDto } from '../dtos/update-product.dto';
import { PaginatedProductsResponseDto, ProductResponseDto } from '../dtos/product-response.dto';
import { ProductResponseMapper } from '../mappers/product-response.mapper';
import {
  ApiCreateProduct,
  ApiListProducts,
  ApiGetProduct,
  ApiUpdateProduct,
  ApiDeleteProduct,
} from '../decorators/api-product.decorator';

@ApiTags('Products')
@Controller('products')
export class ProductController {
  constructor(
    private readonly createProductUseCase: CreateProductUseCase,
    private readonly updateProductUseCase: UpdateProductUseCase,
    private readonly deleteProductUseCase: DeleteProductUseCase,
    private readonly getProductUseCase: GetProductUseCase,
    private readonly listProductsUseCase: ListProductsUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiCreateProduct()
  async create(@Body() dto: CreateProductDto): Promise<ProductResponseDto> {
    const product = await this.createProductUseCase.execute({
      name: dto.name,
      description: dto.description,
      price: dto.price,
      stock: dto.stock,
      sku: dto.sku,
      category: dto.category,
      images: dto.images ?? [],
    });
    return ProductResponseMapper.toResponse(product);
  }

  @Get()
  @ApiListProducts()
  async findAll(
    @Query('limit') limit = '10',
    @Query('offset') offset = '0',
  ): Promise<PaginatedProductsResponseDto> {
    const result = await this.listProductsUseCase.execute({
      limit: Number(limit),
      offset: Number(offset),
    });
    return {
      data: result.data.map(ProductResponseMapper.toResponse),
      total: result.total,
      limit: result.limit,
      offset: result.offset,
    };
  }

  @Get(':id')
  @ApiGetProduct()
  async findOne(@Param('id') id: string): Promise<ProductResponseDto> {
    const product = await this.getProductUseCase.execute(id);
    return ProductResponseMapper.toResponse(product);
  }

  @Put(':id')
  @ApiUpdateProduct()
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateProductDto,
  ): Promise<ProductResponseDto> {
    const product = await this.updateProductUseCase.execute({
      id,
      name: dto.name,
      description: dto.description,
      price: dto.price,
      stock: dto.stock,
      category: dto.category,
      images: dto.images,
    });
    return ProductResponseMapper.toResponse(product);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiDeleteProduct()
  async remove(@Param('id') id: string): Promise<void> {
    await this.deleteProductUseCase.execute(id);
  }
}

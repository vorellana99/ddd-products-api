import { applyDecorators } from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
} from '@nestjs/swagger';
import { CreateProductDto } from '../dtos/create-product.dto';
import { UpdateProductDto } from '../dtos/update-product.dto';
import {
  PaginatedProductsResponseDto,
  ProductResponseDto,
} from '../dtos/product-response.dto';
import { ERROR, EXAMPLE_UUID } from '../docs/product-api.examples';

export const ApiCreateProduct = () =>
  applyDecorators(
    ApiOperation({
      summary: 'Create a product',
      description:
        'Creates a new product in the catalog. The SKU must be unique across all non-deleted products.',
    }),
    ApiBody({ type: CreateProductDto }),
    ApiResponse({ status: 201, description: 'Product created successfully.', type: ProductResponseDto }),
    ApiResponse({ status: 400, description: 'Request body failed validation.', schema: ERROR.validation }),
    ApiResponse({ status: 409, description: 'A product with this SKU already exists.', schema: ERROR.conflict }),
    ApiResponse({ status: 422, description: 'Domain validation error.', schema: ERROR.domain }),
  );

export const ApiListProducts = () =>
  applyDecorators(
    ApiOperation({
      summary: 'List products',
      description: 'Returns a paginated list of active products ordered by creation date (newest first).',
    }),
    ApiQuery({ name: 'limit',  required: false, type: Number, example: 10, description: 'Max results to return (default: 10)' }),
    ApiQuery({ name: 'offset', required: false, type: Number, example: 0,  description: 'Results to skip — use for pagination (default: 0)' }),
    ApiResponse({ status: 200, description: 'Paginated list of products.', type: PaginatedProductsResponseDto }),
  );

export const ApiGetProduct = () =>
  applyDecorators(
    ApiOperation({
      summary: 'Get a product by ID',
      description: 'Returns a single product. Soft-deleted products return 404.',
    }),
    ApiParam({ name: 'id', description: 'Product UUID', example: EXAMPLE_UUID }),
    ApiResponse({ status: 200, description: 'Product found.', type: ProductResponseDto }),
    ApiResponse({ status: 404, description: 'Product not found or has been deleted.', schema: ERROR.notFound }),
  );

export const ApiUpdateProduct = () =>
  applyDecorators(
    ApiOperation({
      summary: 'Update a product',
      description:
        'Partially updates a product. Only the fields provided in the body are changed. SKU is immutable after creation. Returns the full updated product.',
    }),
    ApiParam({ name: 'id', description: 'Product UUID', example: EXAMPLE_UUID }),
    ApiBody({ type: UpdateProductDto }),
    ApiResponse({ status: 200, description: 'Product updated. Returns the product with its new state.', type: ProductResponseDto }),
    ApiResponse({ status: 404, description: 'Product not found or has been deleted.', schema: ERROR.notFound }),
    ApiResponse({ status: 422, description: 'Domain validation error.', schema: ERROR.domainStock }),
  );

export const ApiDeleteProduct = () =>
  applyDecorators(
    ApiOperation({
      summary: 'Delete a product',
      description:
        'Soft-deletes the product (sets deletedAt). The record is retained in the database but excluded from all queries.',
    }),
    ApiParam({ name: 'id', description: 'Product UUID', example: EXAMPLE_UUID }),
    ApiResponse({ status: 204, description: 'Product deleted successfully (no body returned).' }),
    ApiResponse({ status: 404, description: 'Product not found or already deleted.', schema: ERROR.notFound }),
  );

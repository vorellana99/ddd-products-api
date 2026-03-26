import { applyDecorators } from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
} from '@nestjs/swagger';
import { CreateCategoryDto } from '../dtos/create-category.dto';
import { UpdateCategoryDto } from '../dtos/update-category.dto';
import {
  CategoryResponseDto,
  PaginatedCategoriesResponseDto,
} from '../dtos/category-response.dto';
import { CATEGORY_ERROR, EXAMPLE_CATEGORY_UUID } from '../docs/category-api.examples';

export const ApiCreateCategory = () =>
  applyDecorators(
    ApiOperation({
      summary: 'Create a category',
      description: 'Creates a new category. The name must be unique across all non-deleted categories.',
    }),
    ApiBody({ type: CreateCategoryDto }),
    ApiResponse({ status: 201, description: 'Category created successfully.', type: CategoryResponseDto }),
    ApiResponse({ status: 400, description: 'Request body failed validation.', schema: CATEGORY_ERROR.validation }),
    ApiResponse({ status: 409, description: 'A category with this name already exists.', schema: CATEGORY_ERROR.conflict }),
    ApiResponse({ status: 422, description: 'Domain validation error.', schema: CATEGORY_ERROR.domain }),
  );

export const ApiListCategories = () =>
  applyDecorators(
    ApiOperation({
      summary: 'List categories',
      description: 'Returns a paginated list of active categories ordered by creation date (newest first).',
    }),
    ApiQuery({ name: 'limit',  required: false, type: Number, example: 10, description: 'Max results to return (default: 10)' }),
    ApiQuery({ name: 'offset', required: false, type: Number, example: 0,  description: 'Results to skip — use for pagination (default: 0)' }),
    ApiResponse({ status: 200, description: 'Paginated list of categories.', type: PaginatedCategoriesResponseDto }),
  );

export const ApiGetCategory = () =>
  applyDecorators(
    ApiOperation({
      summary: 'Get a category by ID',
      description: 'Returns a single category. Soft-deleted categories return 404.',
    }),
    ApiParam({ name: 'id', description: 'Category UUID', example: EXAMPLE_CATEGORY_UUID }),
    ApiResponse({ status: 200, description: 'Category found.', type: CategoryResponseDto }),
    ApiResponse({ status: 404, description: 'Category not found or has been deleted.', schema: CATEGORY_ERROR.notFound }),
  );

export const ApiUpdateCategory = () =>
  applyDecorators(
    ApiOperation({
      summary: 'Update a category',
      description: 'Partially updates a category. Only the fields provided in the body are changed. Returns the full updated category.',
    }),
    ApiParam({ name: 'id', description: 'Category UUID', example: EXAMPLE_CATEGORY_UUID }),
    ApiBody({ type: UpdateCategoryDto }),
    ApiResponse({ status: 200, description: 'Category updated. Returns the category with its new state.', type: CategoryResponseDto }),
    ApiResponse({ status: 404, description: 'Category not found or has been deleted.', schema: CATEGORY_ERROR.notFound }),
    ApiResponse({ status: 422, description: 'Domain validation error.', schema: CATEGORY_ERROR.domain }),
  );

export const ApiDeleteCategory = () =>
  applyDecorators(
    ApiOperation({
      summary: 'Delete a category',
      description: 'Soft-deletes the category (sets deletedAt). The record is retained in the database but excluded from all queries.',
    }),
    ApiParam({ name: 'id', description: 'Category UUID', example: EXAMPLE_CATEGORY_UUID }),
    ApiResponse({ status: 204, description: 'Category deleted successfully (no body returned).' }),
    ApiResponse({ status: 404, description: 'Category not found or already deleted.', schema: CATEGORY_ERROR.notFound }),
  );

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
import { CreateCategoryUseCase } from '../../application/use-cases/create-category/create-category.use-case';
import { UpdateCategoryUseCase } from '../../application/use-cases/update-category/update-category.use-case';
import { DeleteCategoryUseCase } from '../../application/use-cases/delete-category/delete-category.use-case';
import { GetCategoryUseCase } from '../../application/use-cases/get-category/get-category.use-case';
import { ListCategoriesUseCase } from '../../application/use-cases/list-categories/list-categories.use-case';
import { CreateCategoryDto } from '../dtos/create-category.dto';
import { UpdateCategoryDto } from '../dtos/update-category.dto';
import { CategoryResponseDto, PaginatedCategoriesResponseDto } from '../dtos/category-response.dto';
import { CategoryResponseMapper } from '../mappers/category-response.mapper';
import {
  ApiCreateCategory,
  ApiListCategories,
  ApiGetCategory,
  ApiUpdateCategory,
  ApiDeleteCategory,
} from '../decorators/api-category.decorator';

@ApiTags('Categories')
@Controller('categories')
export class CategoryController {
  constructor(
    private readonly createCategoryUseCase: CreateCategoryUseCase,
    private readonly updateCategoryUseCase: UpdateCategoryUseCase,
    private readonly deleteCategoryUseCase: DeleteCategoryUseCase,
    private readonly getCategoryUseCase: GetCategoryUseCase,
    private readonly listCategoriesUseCase: ListCategoriesUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiCreateCategory()
  async create(@Body() dto: CreateCategoryDto): Promise<CategoryResponseDto> {
    const category = await this.createCategoryUseCase.execute({
      name: dto.name,
      description: dto.description,
    });
    return CategoryResponseMapper.toResponse(category);
  }

  @Get()
  @ApiListCategories()
  async findAll(
    @Query('limit') limit = '10',
    @Query('offset') offset = '0',
  ): Promise<PaginatedCategoriesResponseDto> {
    const result = await this.listCategoriesUseCase.execute({
      limit: Number(limit),
      offset: Number(offset),
    });
    return {
      data: result.data.map(CategoryResponseMapper.toResponse),
      total: result.total,
      limit: result.limit,
      offset: result.offset,
    };
  }

  @Get(':id')
  @ApiGetCategory()
  async findOne(@Param('id') id: string): Promise<CategoryResponseDto> {
    const category = await this.getCategoryUseCase.execute(id);
    return CategoryResponseMapper.toResponse(category);
  }

  @Put(':id')
  @ApiUpdateCategory()
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateCategoryDto,
  ): Promise<CategoryResponseDto> {
    const category = await this.updateCategoryUseCase.execute({
      id,
      name: dto.name,
      description: dto.description,
    });
    return CategoryResponseMapper.toResponse(category);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiDeleteCategory()
  async remove(@Param('id') id: string): Promise<void> {
    await this.deleteCategoryUseCase.execute(id);
  }
}

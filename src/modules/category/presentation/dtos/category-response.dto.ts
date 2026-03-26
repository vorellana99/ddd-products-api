import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CATEGORY_FIELD } from '../docs/category-api.examples';

export class CategoryResponseDto {
  @ApiProperty({ ...CATEGORY_FIELD.id })
  id: string;

  @ApiProperty({ ...CATEGORY_FIELD.name })
  name: string;

  @ApiProperty({ ...CATEGORY_FIELD.description })
  description: string;

  @ApiProperty({ ...CATEGORY_FIELD.isActive })
  isActive: boolean;

  @ApiProperty({ ...CATEGORY_FIELD.createdAt })
  createdAt: Date;

  @ApiProperty({ ...CATEGORY_FIELD.updatedAt })
  updatedAt: Date;

  @ApiPropertyOptional({ ...CATEGORY_FIELD.deletedAt })
  deletedAt: Date | null;
}

export class PaginatedCategoriesResponseDto {
  @ApiProperty({ type: [CategoryResponseDto] })
  data: CategoryResponseDto[];

  @ApiProperty({ ...CATEGORY_FIELD.total })
  total: number;

  @ApiProperty({ ...CATEGORY_FIELD.limit })
  limit: number;

  @ApiProperty({ ...CATEGORY_FIELD.offset })
  offset: number;
}

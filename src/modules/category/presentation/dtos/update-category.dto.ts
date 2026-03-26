import { IsString, IsOptional, MaxLength, MinLength } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { CATEGORY_FIELD } from '../docs/category-api.examples';

export class UpdateCategoryDto {
  @ApiPropertyOptional({ ...CATEGORY_FIELD.name })
  @IsString()
  @IsOptional()
  @MinLength(2)
  @MaxLength(50)
  name?: string;

  @ApiPropertyOptional({ ...CATEGORY_FIELD.description })
  @IsString()
  @IsOptional()
  @MaxLength(500)
  description?: string;
}

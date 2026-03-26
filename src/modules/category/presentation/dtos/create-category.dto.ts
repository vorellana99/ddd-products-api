import { IsString, IsNotEmpty, IsOptional, MaxLength, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CATEGORY_FIELD } from '../docs/category-api.examples';

export class CreateCategoryDto {
  @ApiProperty({ ...CATEGORY_FIELD.name })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(50)
  name: string;

  @ApiPropertyOptional({ ...CATEGORY_FIELD.description })
  @IsString()
  @IsOptional()
  @MaxLength(500)
  description?: string;
}

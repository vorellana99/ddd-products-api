import {
  IsString,
  IsNumber,
  IsPositive,
  IsEnum,
  IsOptional,
  IsArray,
  ValidateNested,
  IsInt,
  Min,
  IsUrl,
  IsNotEmpty,
  MinLength,
  MaxLength,
  Length,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { ProductCategoryEnum } from '../../domain/value-objects/product-category.vo';
import { FIELD } from '../docs/product-api.examples';

class UpdateMoneyDto {
  @ApiPropertyOptional({ ...FIELD.priceAmount })
  @IsNumber()
  @IsPositive()
  amount: number;

  @ApiPropertyOptional({ ...FIELD.priceCurrency })
  @IsString()
  @Length(3, 3, { message: 'currency must be a 3-letter ISO code (e.g. USD)' })
  currency: string;
}

class UpdateProductImageDto {
  @ApiPropertyOptional({ ...FIELD.imageUrl })
  @IsUrl()
  url: string;

  @ApiPropertyOptional({ ...FIELD.imageAltText })
  @IsString()
  @IsNotEmpty()
  altText: string;
}

export class UpdateProductDto {
  @ApiPropertyOptional({ ...FIELD.name })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(100)
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ ...FIELD.description })
  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ ...FIELD.priceObject, type: UpdateMoneyDto })
  @ValidateNested()
  @Type(() => UpdateMoneyDto)
  @IsOptional()
  price?: UpdateMoneyDto;

  @ApiPropertyOptional({ ...FIELD.stock })
  @IsInt()
  @Min(0)
  @IsOptional()
  stock?: number;

  @ApiPropertyOptional({ ...FIELD.category })
  @IsEnum(ProductCategoryEnum, {
    message: `category must be one of: ${Object.values(ProductCategoryEnum).join(', ')}`,
  })
  @IsOptional()
  category?: ProductCategoryEnum;

  @ApiPropertyOptional({ ...FIELD.images, type: [UpdateProductImageDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateProductImageDto)
  @IsOptional()
  images?: UpdateProductImageDto[];
}

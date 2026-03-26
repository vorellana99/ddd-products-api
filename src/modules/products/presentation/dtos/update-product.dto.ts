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
import { ProductCategoryEnum } from '../../domain/value-objects/product-category.vo';

class UpdateMoneyDto {
  @IsNumber()
  @IsPositive()
  amount: number;

  @IsString()
  @Length(3, 3, { message: 'currency must be a 3-letter ISO code (e.g. USD)' })
  currency: string;
}

class UpdateProductImageDto {
  @IsUrl()
  url: string;

  @IsString()
  @IsNotEmpty()
  altText: string;
}

export class UpdateProductDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(100)
  @IsOptional()
  name?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  @IsOptional()
  description?: string;

  @ValidateNested()
  @Type(() => UpdateMoneyDto)
  @IsOptional()
  price?: UpdateMoneyDto;

  @IsInt()
  @Min(0)
  @IsOptional()
  stock?: number;

  @IsEnum(ProductCategoryEnum, {
    message: `category must be one of: ${Object.values(ProductCategoryEnum).join(', ')}`,
  })
  @IsOptional()
  category?: ProductCategoryEnum;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateProductImageDto)
  @IsOptional()
  images?: UpdateProductImageDto[];
}

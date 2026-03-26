import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsEnum,
  IsOptional,
  IsArray,
  ValidateNested,
  IsInt,
  Min,
  IsUrl,
  MinLength,
  MaxLength,
  Length,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ProductCategoryEnum } from '../../domain/value-objects/product-category.vo';

export class MoneyDto {
  @IsNumber()
  @IsPositive()
  amount: number;

  @IsString()
  @Length(3, 3, { message: 'currency must be a 3-letter ISO code (e.g. USD)' })
  currency: string;
}

export class ProductImageDto {
  @IsUrl()
  url: string;

  @IsString()
  @IsNotEmpty()
  altText: string;
}

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(100)
  name: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  description: string;

  @ValidateNested()
  @Type(() => MoneyDto)
  price: MoneyDto;

  @IsInt()
  @Min(0)
  stock: number;

  @IsString()
  @IsNotEmpty()
  sku: string;

  @IsEnum(ProductCategoryEnum, {
    message: `category must be one of: ${Object.values(ProductCategoryEnum).join(', ')}`,
  })
  category: ProductCategoryEnum;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductImageDto)
  @IsOptional()
  images?: ProductImageDto[];
}

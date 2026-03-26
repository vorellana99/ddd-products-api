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
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ProductCategoryEnum } from '../../domain/value-objects/product-category.vo';
import { FIELD } from '../docs/product-api.examples';

export class MoneyDto {
  @ApiProperty({ ...FIELD.priceAmount })
  @IsNumber()
  @IsPositive()
  amount: number;

  @ApiProperty({ ...FIELD.priceCurrency })
  @IsString()
  @Length(3, 3, { message: 'currency must be a 3-letter ISO code (e.g. USD)' })
  currency: string;
}

export class ProductImageDto {
  @ApiProperty({ ...FIELD.imageUrl })
  @IsUrl()
  url: string;

  @ApiProperty({ ...FIELD.imageAltText })
  @IsString()
  @IsNotEmpty()
  altText: string;
}

export class CreateProductDto {
  @ApiProperty({ ...FIELD.name })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(100)
  name: string;

  @ApiProperty({ ...FIELD.description })
  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  description: string;

  @ApiProperty({ ...FIELD.priceObject, type: MoneyDto })
  @ValidateNested()
  @Type(() => MoneyDto)
  price: MoneyDto;

  @ApiProperty({ ...FIELD.stock })
  @IsInt()
  @Min(0)
  stock: number;

  @ApiProperty({ ...FIELD.sku })
  @IsString()
  @IsNotEmpty()
  sku: string;

  @ApiProperty({ ...FIELD.category })
  @IsEnum(ProductCategoryEnum, {
    message: `category must be one of: ${Object.values(ProductCategoryEnum).join(', ')}`,
  })
  category: ProductCategoryEnum;

  @ApiPropertyOptional({ ...FIELD.images, type: [ProductImageDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductImageDto)
  @IsOptional()
  images?: ProductImageDto[];
}

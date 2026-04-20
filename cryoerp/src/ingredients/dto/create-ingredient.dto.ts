import { IsEAN, IsEnum, IsOptional, IsString, Length, Matches } from 'class-validator';
import { IngredientCategory } from '../enums/ingredient-category.enum';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateIngredientDto {
  @ApiProperty({
    description: 'The name of the ingredient',
    example: 'Flour',
  })
  @Length(2, 100)
  @IsString()
  name!: string;

  @ApiProperty({
    description: 'The category of the ingredient',
    enum: IngredientCategory,
  })
  @IsEnum(IngredientCategory)
  category!: IngredientCategory;

  @ApiProperty({
    description: 'The default unit of measurement for the ingredient',
    example: 'grams',
  })
  @Length(1, 20)
  @IsString()
  defaultUnit!: string;

  @ApiPropertyOptional({
    description: 'The barcode of the ingredient',
    example: '1234567890123',
  })
  @Matches(/^\d{8,14}$/)
  @Length(8, 14)
  @IsString()
  @IsOptional()
  barcode?: string;
}

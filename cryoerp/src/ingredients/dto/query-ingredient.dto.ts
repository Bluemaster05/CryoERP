import { IsEnum, IsOptional, IsString } from 'class-validator';
import { IngredientCategory } from '../enums/ingredient-category.enum';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class IngredientQueryDto {
  @ApiPropertyOptional({
    description: 'The category of the ingredient',
    enum: IngredientCategory,
  })
  @IsEnum(IngredientCategory)
  @IsOptional()
  category?: IngredientCategory;

  @ApiPropertyOptional({
    description: 'The search term for the ingredient',
    example: 'flour',
  })
  @IsString()
  @IsOptional()
  search?: string;
}

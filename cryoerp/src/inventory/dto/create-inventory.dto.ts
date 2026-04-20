import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsISO8601,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Length,
} from 'class-validator';

export class CreateInventoryItemDto {
  @ApiProperty({
    description: 'The ID of the ingredient',
    example: 1,
  })
  @IsPositive()
  @IsInt()
  ingredientId!: number;

  @ApiProperty({
    description: 'The ID of the location where the inventory item is stored',
    example: 1,
  })
  @IsPositive()
  @IsInt()
  locationId!: number;
  @ApiProperty({
    description: 'The quantity of the inventory item',
    example: 100,
  })
  @IsPositive()
  @IsNumber()
  quantity!: number;

  @ApiProperty({
    description: 'The unit of measurement for the quantity',
    example: 'grams',
  })
  @Length(1, 20)
  @IsString()
  unit!: string;
  
  @ApiPropertyOptional({
    description: 'The expiration date of the inventory item',
    example: '2023-12-31',
  })
  @IsISO8601()
  @IsString()
  @IsOptional()
  expirationDate?: Date;

  @ApiPropertyOptional({
    description: 'The purchase date of the inventory item',
    example: '2023-01-01',
  })
  @IsISO8601()
  @IsString()
  @IsOptional()
  purchaseDate?: Date;

  @ApiPropertyOptional({
    description: 'Additional notes about the inventory item',
    example: 'This item is for the holiday season.',
  })
  @Length(0, 500)
  @IsString()
  @IsOptional()
  notes?: string;
}

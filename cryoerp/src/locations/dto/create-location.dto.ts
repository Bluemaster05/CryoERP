import {
  IsEnum,
  IsOptional,
  IsString,
  Length,
  Max,
  MaxLength,
} from 'class-validator';
import { LocationType } from '../enums/location-type.enum';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateLocationDto {
  @ApiProperty({
    description: 'The name of the location',
    example: 'Main Freezer',
  })
  @Length(2, 50)
  @IsString()
  name!: string;

  @ApiProperty({
    description: 'The type of the location',
    enum: LocationType,
  })
  @IsEnum(LocationType)
  type!: LocationType;

  @ApiPropertyOptional({
    description: 'The maximum capacity of the location (in units)',
    example: 1000,
  })
  @IsOptional()
  @IsEnum(LocationType)
  @Max(10000)
  maxCapacity?: number;
  @ApiPropertyOptional({
    description: 'Additional notes about the location',
    example: 'This location is for long-term storage.',
  })
  @MaxLength(500)
  @IsString()
  @IsOptional()
  description?: string;
}

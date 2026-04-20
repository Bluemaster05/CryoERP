import {
  IsEnum,
  IsOptional,
} from 'class-validator';
import { LocationType } from '../enums/location-type.enum';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class LocationQueryDto {
  @ApiPropertyOptional({
    description: 'The type of the location to search for',
    enum: LocationType,
  })
  @IsEnum(LocationType)
  @IsOptional()
  type?: LocationType;
}

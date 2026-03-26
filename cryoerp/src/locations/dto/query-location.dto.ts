import {
  IsEnum,
  IsOptional,
  IsString,
  Length,
  Max,
  MaxLength,
} from 'class-validator';
import { LocationType } from '../enums/location-type.enum';

export class LocationQueryDto {
  @IsEnum(LocationType)
  @IsOptional()
  type?: LocationType;
}

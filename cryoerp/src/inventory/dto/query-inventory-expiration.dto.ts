import { Type } from "class-transformer";
import { IsInt, IsOptional, IsPositive } from "class-validator";

export class QueryInventoryExpirationDto {
  @Type(() => Number)
  @IsPositive()
  @IsInt()
  @IsOptional()
  days?: number;
}
import { ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsInt, IsOptional, IsPositive } from "class-validator";

export class QueryInventoryExpirationDto {
  @ApiPropertyOptional({
    description: 'The number of days until the inventory item expires',
    example: 7,
  })
  @Type(() => Number)
  @IsPositive()
  @IsInt()
  @IsOptional()
  days?: number;
}
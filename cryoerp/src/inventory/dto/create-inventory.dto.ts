import { IsInt, IsISO8601, IsNumber, IsOptional, IsPositive, IsString, Length } from "class-validator";

export class CreateInventoryItemDto {
    @IsPositive()
    @IsInt()
    ingredientId!: number;

    @IsPositive()
    @IsInt()
    locationId!: number;

    @IsPositive()
    @IsNumber()
    quantity!: number;

    @Length(1, 20)
    @IsString()
    unit!: string;

    @IsISO8601()
    @IsString()
    @IsOptional()
    expirationDate?: Date;

    @IsISO8601()
    @IsString()
    @IsOptional()
    purchaseDate?: Date;

    @Length(0, 500)
    @IsString()
    @IsOptional()
    notes?: string;
}

import { IsEnum, IsOptional, IsString, Length, Matches } from "class-validator";
import { IngredientCategory } from "../enums/ingredient-category.enum";

export class IngredientQueryDto {
    @Length(2, 100)
    @IsString()
    @IsOptional()
    name!: string;

    @IsEnum(IngredientCategory)
    @IsOptional()
    category!: IngredientCategory;

    @Length(1, 20)
    @IsString()
    @IsOptional()
    defaultUnit!: string;

    @Matches(/^\d{8,14}$/)
    @Length(8, 14)
    @IsString()
    @IsOptional()
    barCode?: string;
    
    @IsString()
    @IsOptional()
    search?: string;
}

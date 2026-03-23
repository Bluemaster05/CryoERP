import { IsEnum, IsOptional, IsString, Length, Matches } from "class-validator";
import { IngredientCategory } from "../enums/ingredient-category.enum";

export class IngredientQueryDto {

    @IsEnum(IngredientCategory)
    @IsOptional()
    category!: IngredientCategory;
    
    @IsString()
    @IsOptional()
    search?: string;
}

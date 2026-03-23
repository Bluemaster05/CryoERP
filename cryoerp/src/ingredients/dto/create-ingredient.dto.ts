import { IsEnum, IsOptional, IsString, Length, Matches } from "class-validator";
import { IngredientCategory } from "../enums/ingredient-category.enum";

export class CreateIngredientDto {
    @Length(2, 100)
    @IsString()
    name!: string;

    @IsEnum(IngredientCategory)
    category!: IngredientCategory;

    @Length(1, 20)
    @IsString()
    defaultUnit!: string;

    @Matches(/^\d{8,14}$/)
    @Length(8, 14)
    @IsString()
    @IsOptional()
    barCode?: string;
}

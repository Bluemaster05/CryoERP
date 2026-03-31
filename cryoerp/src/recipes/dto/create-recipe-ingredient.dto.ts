import { IsInt, IsPositive, IsString, Length } from "class-validator";
import { Ingredient } from "src/ingredients/entities/ingredient.entity";

export class CreateRecipeIngredientDto {
    @IsPositive()
    @IsInt()
    ingredientId: number;

    @IsPositive()
    @IsInt()
    quantity: number;

    @Length(1, 20)
    @IsString()
    unit: string;
}
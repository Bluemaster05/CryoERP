import { IsInt, IsNumber, IsPositive, IsString, Length } from "class-validator";
import { Ingredient } from "../../ingredients/entities/ingredient.entity";

export class CreateRecipeIngredientDto {
    @IsPositive()
    @IsInt()
    ingredientId!: number;

    @IsPositive()
    @IsNumber()
    quantity!: number;

    @Length(1, 20)
    @IsString()
    unit!: string;
}
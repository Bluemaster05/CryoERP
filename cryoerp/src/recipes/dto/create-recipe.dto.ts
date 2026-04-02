import { ArrayMinSize, IsArray, IsInt, IsNotEmpty, IsNotEmptyObject, IsPositive, IsString, Length, Max, MaxLength, Min, MinLength, ValidateNested } from "class-validator";
import { CreateRecipeIngredientDto } from "./create-recipe-ingredient.dto";
import { Type } from "class-transformer";

export class CreateRecipeDto {
    @Length(2, 100)
    @IsString()
    name!: string;

    @MaxLength(1000)
    @IsString()
    description!: string;

    @MinLength(1)
    @IsString()
    instructions!: string;

    @IsPositive()
    @IsInt()
    servings!: number;

    @Min(0)
    @IsInt()
    prepTime!: number;

    @Min(0)
    @IsInt()
    cookTime!: number;

    @Type(() => CreateRecipeIngredientDto)
    @ValidateNested({ each: true })
    @IsArray() //Added
    @ArrayMinSize(1)
    ingredients!: CreateRecipeIngredientDto[];
}

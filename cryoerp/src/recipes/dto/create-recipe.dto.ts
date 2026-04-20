import { ArrayMinSize, IsArray, IsInt, IsNotEmpty, IsNotEmptyObject, IsPositive, IsString, Length, Max, MaxLength, Min, MinLength, ValidateNested } from "class-validator";
import { CreateRecipeIngredientDto } from "./create-recipe-ingredient.dto";
import { Type } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";

export class CreateRecipeDto {
    @ApiProperty({
        description: 'The name of the recipe',
        example: 'Spaghetti Carbonara',
    })
    @Length(2, 100)
    @IsString()
    name!: string;

    @ApiProperty({
        description: 'A brief description of the recipe',
        example: 'A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper.',
    })
    @MaxLength(1000)
    @IsString()
    description!: string;

    @ApiProperty({
        description: 'The instructions for preparing the recipe',
        example: '1. Boil the pasta. 2. Cook the pancetta. 3. Mix eggs and cheese. 4. Combine everything.',
    })
    @MinLength(1)
    @IsString()
    instructions!: string;

    
    @ApiProperty({
        description: 'The number of servings the recipe makes',
        example: 4,
    })
    @IsPositive()
    @IsInt()
    servings!: number;

    @ApiProperty({
        description: 'The preparation time for the recipe',
        example: 15,
    })
    @Min(0)
    @IsInt()
    prepTime!: number;

    @ApiProperty({
        description: 'The cooking time for the recipe',
        example: 30,
    })
    @Min(0)
    @IsInt()
    cookTime!: number;

    @ApiProperty({
        description: 'The list of ingredients required for the recipe',
        type: [CreateRecipeIngredientDto],
    })
    @Type(() => CreateRecipeIngredientDto)
    @ValidateNested({ each: true })
    @IsArray() //Added
    @ArrayMinSize(1)
    ingredients!: CreateRecipeIngredientDto[];
}

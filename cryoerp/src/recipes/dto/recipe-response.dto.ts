import { ApiProperty } from "@nestjs/swagger";
import { RecipeIngredientResponseDto } from "./recipe-ingredient-response.dto";

export class RecipeResponseDto {
    @ApiProperty({
        description: "Unique identifier for the recipe",
        example: 1,
    })
    id!: number;
    @ApiProperty({
        description: "Name of the recipe",
        example: "Pasta Primavera",
    })
    name!: string;
    @ApiProperty({
        description: "Description of the recipe",
        example: "A delicious pasta dish with fresh vegetables.",
    })
    description!: string;
    @ApiProperty({
        description: "Instructions for preparing the recipe",
        example: "1. Cook pasta according to package instructions. 2. Sauté vegetables in olive oil. 3. Combine pasta and vegetables, and season with salt and pepper.",
    })
    instructions!: string;
    @ApiProperty({
        description: "Number of servings the recipe makes",
        example: 4,
    })
    servings!: number;
    @ApiProperty({
        description: "Preparation time in minutes",
        example: 15,
    })
    prepTime!: number;
    @ApiProperty({
        description: "Cooking time in minutes",
        example: 20,
    })
    cookTime!: number;
    @ApiProperty({
        description: "Total time in minutes",
        example: 35,
    })
    createdAt!: Date;
    @ApiProperty({
        description: "Timestamp of when the recipe was last updated",
        example: "2023-01-01T00:00:00.000Z",
    })
    updatedAt!: Date;
    @ApiProperty({
        description: "Id of the user who owns the recipe",
        example: 1,
    })
    user!: number;
    @ApiProperty({
        description: "List of ingredients required for the recipe",
        type: [RecipeIngredientResponseDto],
    })
    ingredients!: RecipeIngredientResponseDto[];
}
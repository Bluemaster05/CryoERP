import { ApiProperty } from "@nestjs/swagger";

export class AvailableRecipeResponseDto {
    @ApiProperty({
        description: 'The unique identifier for the recipe',
        example: 1,
    })
    id!: number;
    @ApiProperty({
        description: 'The name of the recipe',
        example: 'Pancakes',
    })
    name!: string;
    @ApiProperty({
        description: 'The number of servings the recipe makes',
        example: 4,
    })
    servings!: number;
    @ApiProperty({
        description: 'Preparation time in minutes',
        example: 15,
    })
    prepTime!: number;
    @ApiProperty({
        description: 'Cooking time in minutes',
        example: 20,
    })
    cookTime!: number;
    @ApiProperty({
        description: 'Total time in minutes',
        example: "35",
    })
    ingredientCount!: string;

}
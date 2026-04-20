import { ApiProperty } from "@nestjs/swagger";
import { AvailableIngredientResponseDto } from "./available-ingredient-response.dto";

export class AvailabilityRecipeResponseDto {
    @ApiProperty({
        description: 'The unique identifier for the recipe',
        example: 1,
    })
    recipeId!: number;
    @ApiProperty({
        description: 'The name of the recipe',
        example: 'Milkshake',
    })
    recipeName!: string;
    @ApiProperty({
        description: 'List of ingredients required for the recipe along with their availability status',
        type: [AvailableIngredientResponseDto],
    })
    ingredients!: AvailableIngredientResponseDto[];
    @ApiProperty({
        description: 'Indicates if the recipe can be made with the current inventory',
        example: true,
    })
    canMake!: boolean;
}
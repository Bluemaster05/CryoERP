import { ApiProperty } from "@nestjs/swagger";
import { ShoppingIngredientResponseDto } from "./shopping-ingredient-response.dto";

export class ShoppingListResponseDto {
    @ApiProperty({
        description: 'The unique identifier for the recipe',
        example: 1,
    })
    recipeId!: number;
    @ApiProperty({
        description: 'The name of the recipe',
        example: 'Chocolate Cake',
    })
    recipeName!: string;
    @ApiProperty({
        description: 'List of ingredients that need to be purchased for the recipe',
        type: [ShoppingIngredientResponseDto],
    })
    items!: ShoppingIngredientResponseDto[];
}
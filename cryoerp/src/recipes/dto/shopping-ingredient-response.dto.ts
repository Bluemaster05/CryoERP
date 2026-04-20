import { ApiProperty } from "@nestjs/swagger";

export class ShoppingIngredientResponseDto {
    @ApiProperty({
        description: 'The unique identifier for the ingredient',
        example: 1,
    })
    ingredientId!: number;
    @ApiProperty({
        description: 'The name of the ingredient',
        example: 'Milk',
    })
    ingredientName!: string;
    @ApiProperty({
        description: 'The quantity required for the recipe',
        example: 2,
    })
    required!: number;
    @ApiProperty({
        description: 'The amount of the ingredient that is currently available in the inventory',
        example: 1,
    })
    available!: number;
    @ApiProperty({
        description: 'The quantity of the ingredient that needs to be purchased to meet the recipe requirements',
        example: 1,
    })
    needed!: number;
    @ApiProperty({
        description: 'The unit of measurement for the ingredient',
        example: 'liters',
    })
    unit!: string;
}
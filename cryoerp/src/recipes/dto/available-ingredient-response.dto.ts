import { ApiProperty } from "@nestjs/swagger";

export class AvailableIngredientResponseDto {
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
        description: 'The unit of measurement for the required quantity',
        example: 'liters',
    })
    requiredUnit!: string;
    @ApiProperty({
        description: 'The quantity of the ingredient available in the inventory',
        example: 3,
    })
    available!: number;
    @ApiProperty({
        description: 'Indicates if there is enough of the ingredient available',
        example: true,
    })
    sufficient!: boolean;
}
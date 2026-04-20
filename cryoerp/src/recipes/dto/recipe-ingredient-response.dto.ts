import { ApiProperty } from "@nestjs/swagger";
import { IngredientResponseDto } from "../../ingredients/dto/ingredient-response.dto";

export class RecipeIngredientResponseDto {
    @ApiProperty({
        description: "Unique identifier for the recipe ingredient",
        example: 1,
    })
    id!: number;
    @ApiProperty({
        description: "The ingredient associated with the recipe",
        type: IngredientResponseDto,
    })
    ingredient!: IngredientResponseDto;
    @ApiProperty({
        description: "Quantity of the ingredient required for the recipe",
        example: 2,
    })
    quantity!: number;
    @ApiProperty({
        description: "Unit of measurement for the ingredient",
        example: "cups",
    })
    unit!: string;

}
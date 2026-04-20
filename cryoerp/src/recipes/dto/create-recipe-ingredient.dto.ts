import { IsInt, IsNumber, IsPositive, IsString, Length } from "class-validator";
import { Ingredient } from "../../ingredients/entities/ingredient.entity";
import { ApiProperty } from "@nestjs/swagger";

export class CreateRecipeIngredientDto {
    @ApiProperty({
        description: 'The ID of the ingredient',
        example: 1,
    })
    @IsPositive()
    @IsInt()
    ingredientId!: number;

    @ApiProperty({
        description: 'The quantity of the ingredient',
        example: 5,
    })
    @IsPositive()
    @IsNumber()
    quantity!: number;

    @ApiProperty({
        description: 'The unit of measurement for the ingredient',
        example: 'grams',
    })
    @Length(1, 20)
    @IsString()
    unit!: string;
}
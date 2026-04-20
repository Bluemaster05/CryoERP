import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IngredientCategory } from "../enums/ingredient-category.enum";

export class IngredientResponseDto {
    @ApiProperty({
        description: "Unique identifier for the ingredient",
        example: 1,
    })
    id!: number;
    @ApiProperty({
        description: "Name of the ingredient",
        example: "Milk",
    })
    name!: string;
    @ApiProperty({
        description: "Category of the ingredient",
        enum: IngredientCategory,
    })
    category!: IngredientCategory;
    @ApiProperty({
        description: "Default unit of measurement for the ingredient",
        example: "liters",
    })
    defaultUnit!: string;
    @ApiProperty({
        description: "Barcode for the ingredient",
        example: "123456789012",
    })
    barcode?: string;
    @ApiPropertyOptional({
        description: "Timestamp when the ingredient was created",
        example: "2023-01-01T00:00:00.000Z",
    })
    createdAt!: Date;
    @ApiProperty({
        description: "Timestamp when the ingredient was last updated",
        example: "2023-01-01T00:00:00.000Z",
    })
    updatedAt!: Date;
}
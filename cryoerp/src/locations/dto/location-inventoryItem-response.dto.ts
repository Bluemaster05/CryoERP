import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IngredientResponseDto } from "../../ingredients/dto/ingredient-response.dto";

export class LocationInventoryItemResponseDto {
    @ApiProperty({
        description: "Unique identifier for the inventory item",
        example: 1,
    })
    id!: number;
    @ApiProperty({
        description: "Ingredient associated with the inventory item",
        type: IngredientResponseDto,
    })
    ingredient!: IngredientResponseDto;
    @ApiProperty({
        description: "Id of the location where the inventory item is stored",
        example: 1,
    })
    location!: number;
    @ApiProperty({
        description: "Quantity of the ingredient in the inventory item",
        example: 2,
    })
    quantity!: number;
    @ApiProperty({
        description: "Unit of measurement for the quantity",
        example: "liters",
    })
    unit!: string;
    @ApiProperty({
        description: "Expiration date of the inventory item",
        example: "2023-01-01T00:00:00.000Z",
    })
    expirationDate?: Date;
    @ApiPropertyOptional({
        description: "Purchase date of the inventory item",
        example: "2023-01-01T00:00:00.000Z",
    })
    purchasedDate?: Date;
    @ApiPropertyOptional({
        description: "Additional notes about the inventory item",
        example: "This item is for the upcoming event.",
    })
    notes?: string;
    @ApiPropertyOptional({
        description: "Timestamp when the inventory item was created",
        example: "2023-01-01T00:00:00.000Z",
    })
    createdAt!: Date;
    @ApiProperty({
        description: "Timestamp when the inventory item was last updated",
        example: "2023-01-01T00:00:00.000Z",
    })
    updatedAt!: Date;

}
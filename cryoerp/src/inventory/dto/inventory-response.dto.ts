import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IngredientResponseDto } from "../../ingredients/dto/ingredient-response.dto";
import { Ingredient } from "../../ingredients/entities/ingredient.entity";
import { InventoryLocationResponseDto } from "./inventory-location-response.dto";

export class InventoryResponseDto {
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
        description: "Location of the inventory item",
        type: InventoryLocationResponseDto,
    })
    location!: InventoryLocationResponseDto;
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
    @ApiPropertyOptional({
        description: "Expiration date of the inventory item",
        example: "2023-01-01T00:00:00.000Z",
    })
    expirationDate?: Date;
    @ApiPropertyOptional({
        description: "Date when the inventory item was purchased",
        example: "2023-01-01T00:00:00.000Z",
    })
    purchasedDate?: Date;
    @ApiPropertyOptional({
        description: "Additional notes about the inventory item",
        example: "This item is for the upcoming event.",
    })
    notes?: string;
    @ApiProperty({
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
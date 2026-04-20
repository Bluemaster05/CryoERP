import { ApiProperty } from "@nestjs/swagger";

export class InventorySummaryResponseDto {
    @ApiProperty({
        description: "Unique identifier for the inventory location",
        example: 1,
    })
    locationId!: number;
    @ApiProperty({
        description: "Name of the inventory location",
        example: "Main Warehouse",
    })
    locationName!: string;
    @ApiProperty({
        description: "Type of the inventory location",
        example: "Warehouse",
    })
    itemCount!: number;
    @ApiProperty({
        description: "Total quantity of all items in the inventory location",
        example: 100,
    })
    totalQuantity!: number;
    @ApiProperty({
        description: "Number of expired items in the inventory location",
        example: 5,
    })
    expiredCount!: number;
}
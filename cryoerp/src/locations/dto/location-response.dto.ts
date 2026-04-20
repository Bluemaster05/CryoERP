import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { LocationType } from "../enums/location-type.enum";
import { LocationInventoryItemResponseDto } from "./location-inventoryItem-response.dto";

export class LocationResponseDto {
    @ApiProperty({
        description: "Unique identifier for the location",
        example: 1,
    })
    id!: number;
    @ApiProperty({
        description: "Name of the location",
        example: "Main Warehouse",
    })
    name!: string;
    @ApiProperty({
        description: "Type of the location",
        enum: LocationType,
    })
    type!: LocationType;
    @ApiProperty({
        description: "Description of the location",
        example: "This is the main warehouse where we store most of our inventory.",
    })
    description?: string;
    @ApiPropertyOptional({
        description: "Timestamp when the location was created",
        example: "2023-01-01T00:00:00.000Z",
    })
    createdAt!: Date;
    @ApiProperty({
        description: "Timestamp when the location was last updated",
        example: "2023-01-01T00:00:00.000Z",
    })
    updatedAt!: Date;
    @ApiProperty({
        description: "Id of the user who owns the location",
        example: 1,
    })
    user!: number;
    @ApiProperty({
        description: "List of inventory items stored in the location",
        type: [LocationInventoryItemResponseDto],
    })
    inventoryItems!: LocationInventoryItemResponseDto[];
}
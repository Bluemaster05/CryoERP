import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { LocationType } from "../../locations/enums/location-type.enum";

export class InventoryLocationResponseDto {
    @ApiProperty({
        description: "Unique identifier for the inventory location",
        example: 1,
    })
    id!: number;
    @ApiProperty({
        description: "Name of the inventory location",
        example: "Main Warehouse",
    })
    name!: string;
    @ApiProperty({
        description: "Type of the inventory location",
        enum: LocationType,
    })
    type!: LocationType;
    @ApiProperty({
        description: "Description of the inventory location",
        example: "This is the main warehouse where we store most of our inventory.",
    })
    description?: string;
    @ApiPropertyOptional({
        description: "Timestamp of when the inventory location was created",
        example: "2023-01-01T00:00:00.000Z",
    })
    createdAt!: Date;
    @ApiPropertyOptional({
        description: "Timestamp of when the inventory location was last updated",
        example: "2023-01-01T00:00:00.000Z",
    })
    updatedAt!: Date
    @ApiProperty({
        description: "Id of the user who owns the inventory location",
        example: 1,
    })
    user!: number;
}
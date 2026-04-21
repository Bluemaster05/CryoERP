import { IsEnum, IsISO8601, IsOptional, IsString, MaxLength } from "class-validator";
import { MaintenanceMode } from "../enums/MaintenanceMode.enum";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class SetMaintenanceStatusDto {
    @ApiProperty({
        description: 'The maintenance mode to set for the application',
        enum: MaintenanceMode,
    })
    @IsEnum(MaintenanceMode)
    mode!: MaintenanceMode;

    @ApiPropertyOptional({
        description: 'The reason for the maintenance mode, if applicable',
        example: 'Scheduled maintenance for database upgrades',
    })
    @MaxLength(500)
    @IsString()
    @IsOptional()
    reason?: string;

    @ApiPropertyOptional({
        description: 'The scheduled start time for the maintenance mode, if applicable',
        example: '2024-07-01T00:00:00Z',
    })
    @IsISO8601()
    @IsString()
    @IsOptional()
    scheduledStartTime?: string;
}
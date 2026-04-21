import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { MaintenanceMode } from "../enums/MaintenanceMode.enum";

export class MaintananceStatusResponseDto {
    @ApiProperty({
        description: 'The current maintenance mode of the application',
        enum: MaintenanceMode,
    })
    mode!: MaintenanceMode;
    @ApiPropertyOptional({
        description: 'The reason for the maintenance mode, if applicable',
        example: 'Scheduled maintenance for database upgrades',
    })
    reason?: string;
    @ApiPropertyOptional({
        description: 'The scheduled start time for the maintenance mode, if applicable',
        example: '2024-07-01T00:00:00Z',
    })
    scheduledStartTime?: string;
    @ApiProperty({
        description: 'The timestamp of when the maintenance status was last updated',
        example: '2024-06-30T12:00:00Z',
    })
    updatedAt!: string;
}
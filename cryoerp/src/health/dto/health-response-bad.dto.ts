import { ApiProperty } from "@nestjs/swagger";

export class HealthResponseBadDto {
    @ApiProperty({
        description: "Status of the application",
        example: "ok",
    })
    status!: string;
    @ApiProperty({
        description: "Status of the database connection",
        example: "disconnected",
    })
    database!: string;
    @ApiProperty({
        description: "Timestamp of the health check",
        example: "2023-01-01T00:00:00.000Z",
    })
    timestamp!: Date;
}
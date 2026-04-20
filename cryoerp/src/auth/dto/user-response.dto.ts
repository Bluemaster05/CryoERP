import { ApiProperty } from "@nestjs/swagger";
import { Role } from "../../user/role.enum";

export class UserResponse {
    @ApiProperty({
        description: 'The unique identifier for the user',
        example: 1,
    })
    id!: number;
    @ApiProperty({
        description: 'The email address of the user',
        example: "test@email.com",
    })
    email!: string;
    @ApiProperty({
        description: 'The username of the user',
        example: "testuser",
    })
    username!: string;
    @ApiProperty({
        description: 'The role of the user',
        enum: Role,
    })
    role!: Role;
    @ApiProperty({
        description: 'The date and time when the user was created',
        example: "2024-01-01T00:00:00.000Z",
    })
    createdAt!: Date;
    @ApiProperty({
        description: 'The date and time when the user was last updated',
        example: "2024-01-01T00:00:00.000Z",
    })
    updatedAt!: Date;
}
import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString } from "class-validator";

export class RegisterDto {
    @ApiProperty({
        description: 'The email address of the user',
        example: 'user@example.com'
    })
    @IsEmail()
    @IsString()
    email!: string;

    @ApiProperty({
        description: 'The username of the user',
        example: 'john_doe'
    })
    @IsString()
    username!: string;
    
    @ApiProperty({
        description: 'The password of the user',
        example: 'P@ssw0rd'
    })
    @IsString()
    password!: string;
}
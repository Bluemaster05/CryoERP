import { IsEmail, IsString } from "class-validator";

export class RegisterDto {
    @IsEmail()
    @IsString()
    email!: string;

    @IsString()
    username!: string;
    
    @IsString()
    password!: string;
}
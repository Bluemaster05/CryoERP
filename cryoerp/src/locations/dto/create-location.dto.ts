import { IsEnum, IsOptional, IsString, Length, Max, MaxLength } from "class-validator";
import { LocationType } from "../enums/location-type.enum";

export class CreateLocationDto {
    @Length(2, 50)
    @IsString()
    name!: string;

    @IsEnum(LocationType)
    type!: LocationType;
    
    @MaxLength(500)
    @IsString()
    @IsOptional()
    description?: string;
}

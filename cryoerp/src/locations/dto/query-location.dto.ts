import { IsEnum, IsOptional, IsString, Length, Max, MaxLength } from "class-validator";
import { LocationType } from "../enums/location-type.enum";

export class LocationQueryDto {
    @Length(2, 50)
    @IsString()
    @IsOptional()
    name!: string;

    @IsEnum(LocationType)
    @IsOptional()
    type!: LocationType;
    
    @MaxLength(500)
    @IsString()
    @IsOptional()
    description?: string;
}

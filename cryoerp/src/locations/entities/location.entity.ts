import { Enum, PrimaryKey, Property } from "@mikro-orm/core";
import { LocationType } from "../enums/location-type.enum";

export class Location {
    @PrimaryKey({ autoincrement: true })
    id!: number;


    @Property({ length: 50 })
    name!: string;

    @Enum(() => LocationType)
    type!: LocationType;

    @Property({ nullable: true, length: 500 })
    description?: string;

    @Property({ onCreate: () => new Date() })
    createdAt = Date;

    @Property({ onUpdate: () => new Date() })
    updatedAt = Date;
}

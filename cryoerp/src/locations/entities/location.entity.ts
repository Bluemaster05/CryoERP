import { Enum, PrimaryKey, Property } from "@mikro-orm/core";
import { LocationType } from "../enums/location-type.enum";

export class Location {
    @PrimaryKey()
    id!: number;


    @Property({ length: 50 })
    name!: string;

    @Enum()
    type!: LocationType;

    @Property({ nullable: true })
    description?: string;

    @Property({ onCreate: () => new Date() })
    createdAt = Date;

    @Property({ onUpdate: () => new Date() })
    updatedAt = Date;
}

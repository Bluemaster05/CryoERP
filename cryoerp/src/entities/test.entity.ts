import { Entity, PrimaryKey } from "@mikro-orm/core";

@Entity()
export class Test {
    @PrimaryKey({
        type: 'int',
        autoincrement: true,
    })
    id!: number
    name!: string
}
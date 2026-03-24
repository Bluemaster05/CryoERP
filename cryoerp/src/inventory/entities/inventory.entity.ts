import { ManyToOne, PrimaryKey, Property } from "@mikro-orm/core";
import { Ingredient } from "src/ingredients/entities/ingredient.entity";
import { Location } from "src/locations/entities/location.entity";

<<<<<<< Updated upstream
export class Inventory {
    @PrimaryKey({ autoincrement: true })
=======
export class InventoryItem {
    @PrimaryKey()
>>>>>>> Stashed changes
    id!: number;

    @ManyToOne(() => Ingredient)
    ingredient!: Ingredient;

    @ManyToOne(() => Location)
    location!: Location;

    @Property({ unsigned: true })
    quantity!: number;

    @Property({ length: 20 })
    unit!: string;

    @Property({ nullable: true })
    expirationDate?: Date;

    @Property({ nullable: true })
    purchaseDate?: Date;

    @Property({ nullable: true, length: 500 })
    notes?: string;

    @Property({ onCreate: () => new Date() })
    createdAt = Date;

    @Property({ onUpdate: () => new Date() })
    updatedAt = Date;
}

import { Dictionary } from "@mikro-orm/core";
import { EntityManager } from "@mikro-orm/postgresql";
import { Seeder } from "@mikro-orm/seeder";
import { Location } from "../locations/entities/location.entity";
import { LocationType } from "../locations/enums/location-type.enum";

export class LocationSeeder extends Seeder {
    async run(em: EntityManager, context: Dictionary) {
        const now = new Date();
        const before = new Date(now);
        before.setDate(now.getDate() - 7);
        const inSevenDays = new Date(now);
        inSevenDays.setDate(now.getDate() + 7);
        const inThirtyDays = new Date(now);
        inThirtyDays.setDate(now.getDate() + 30);

        context.now = now;
        context.before = before;
        context.inSevenDays = inSevenDays;
        context.inThirtyDays = inThirtyDays;


        context.fridge = em.create(Location, {
            name: "Main Fridge",
            type: LocationType.FRIDGE,
            description: "Everyday refrigerated items",
            user: context.adminUser,
        });
        context.pantry = em.create(Location, {
            name: "Dry Pantry",
            type: LocationType.PANTRY,
            description: "Shelf-stable dry goods",
            user: context.adminUser,
        });
        context.freezer = em.create(Location, {
            name: "Chest Freezer",
            type: LocationType.FREEZER,
            description: "Frozen proteins and leftovers",
            user: context.adminUser,
        });
        context.freezer2 = em.create(Location, {
            name: "Fresser",
            type: LocationType.FREEZER,
            description: "Frofwefwefwefwfzen proteins and leftovers",
            user: context.adminUser,
        });

        em.persist([context.fridge, context.pantry, context.freezer]);
    }
}
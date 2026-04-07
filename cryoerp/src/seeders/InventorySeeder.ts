import { Dictionary } from "@mikro-orm/core";
import { EntityManager } from "@mikro-orm/postgresql";
import { Seeder } from "@mikro-orm/seeder";
import { InventoryItem } from "../inventory/entities/inventory.entity";

export class InventorySeeder extends Seeder {
    async run(em: EntityManager, context: Dictionary) {
        context.flourBag = em.create(InventoryItem, {
            ingredient: context.flour,
            quantity: 2500,
            unit: "g",
            location: context.pantry,
            purchaseDate: context.now,
            expirationDate: context.before,
            notes: "Large baking bag",
        });
        context.sugarBag = em.create(InventoryItem, {
            ingredient: context.sugar,
            quantity: 1200,
            unit: "g",
            location: context.pantry,
            purchaseDate: context.now,
            expirationDate: context.before,
        });
        context.eggsCarton = em.create(InventoryItem, {
            ingredient: context.eggs,
            quantity: 1,
            unit: "pcs",
            location: context.fridge,
            expirationDate: context.inSevenDays,
            purchaseDate: context.now,
        });
        context.milkJug = em.create(InventoryItem, {
            ingredient: context.milk,
            quantity: 2000,
            unit: "ml",
            location: context.fridge,
            expirationDate: context.inSevenDays,
            purchaseDate: context.now,
        });
        context.chickenPack = em.create(InventoryItem, {
            ingredient: context.chicken,
            quantity: 1500,
            unit: "g",
            location: context.freezer,
            expirationDate: context.inThirtyDays,
            purchaseDate: context.now,
        });
        context.saltJar = em.create(InventoryItem, {
            ingredient: context.salt,
            quantity: 500,
            unit: "g",
            location: context.pantry,
            purchaseDate: context.now,
        });

        em.persist([context.flourBag, context.sugarBag, context.eggsCarton, context.milkJug, context.chickenPack, context.saltJar]);
    }
}
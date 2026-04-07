import { Dictionary } from "@mikro-orm/core";
import { EntityManager } from "@mikro-orm/postgresql";
import { Seeder } from "@mikro-orm/seeder";
import { Ingredient } from "../ingredients/entities/ingredient.entity";
import { IngredientCategory } from "../ingredients/enums/ingredient-category.enum";

export class IngredientSeeder extends Seeder {
    async run(em: EntityManager, context: Dictionary) {
        context.flour = em.create(Ingredient, {
            name: "All-Purpose Flour",
            category: IngredientCategory.GRAIN,
            defaultUnit: "g",
            barcode: "1234567890123",
        });
        context.sugar = em.create(Ingredient, {
            name: "Granulated Sugar",
            category: IngredientCategory.OTHER,
            defaultUnit: "g",
            barcode: "1234567890124",
        });
        context.eggs = em.create(Ingredient, {
            name: "Eggs",
            category: IngredientCategory.DAIRY,
            defaultUnit: "pcs",
            barcode: "1234567890125",
        });
        context.milk = em.create(Ingredient, {
            name: "Whole Milk",
            category: IngredientCategory.DAIRY,
            defaultUnit: "ml",
            barcode: "1234567890126",
        });
        context.chicken = em.create(Ingredient, {
            name: "Chicken Breast",
            category: IngredientCategory.PROTEIN,
            defaultUnit: "g",

        });
        context.salt = em.create(Ingredient, {
            name: "Sea Salt",
            category: IngredientCategory.SPICE,
            defaultUnit: "g",
            barcode: "1234567890128",
        });

        em.persist([context.flour, context.sugar, context.eggs, context.milk, context.chicken, context.salt]);
    }
}
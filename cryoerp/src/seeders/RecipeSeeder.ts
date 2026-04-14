import { Dictionary } from "@mikro-orm/core";
import { EntityManager } from "@mikro-orm/postgresql";
import { Seeder } from "@mikro-orm/seeder";
import { Recipe } from "../recipes/entities/recipe.entity";
import { RecipeIngredient } from "../recipes/entities/recipe-ingredient.entity";

export class RecipeSeeder extends Seeder {
    async run(em: EntityManager, context: Dictionary) {
        context.basicPancakes = em.create(Recipe, {
            name: "Basic Pancakes",
            description: "Simple fluffy pancakes for breakfast.",
            instructions:
                "Whisk dry ingredients, add eggs and milk, then cook scoops on a hot skillet until golden on both sides.",
            servings: 4,
            prepTime: 10,
            cookTime: 15,
            ingredients: [],
            user: context.adminUser,
        });

        context.bakedChicken = em.create(Recipe, {
            name: "Simple Baked Chicken",
            description: "Seasoned chicken breast baked until tender.",
            instructions:
                "Season chicken with salt, place in baking dish, and bake at 400F until internal temperature reaches 165F.",
            servings: 3,
            prepTime: 10,
            cookTime: 25,
            ingredients: [],
            user: context.adminUser,
        });

        context.partySizePancakes = em.create(Recipe, {
            name: "Party-Size Pancakes",
            description:
                "Oversized pancake batch that should fail availability checks with current seed inventory.",
            instructions:
                "Mix flour, sugar, eggs, and milk into a batter and cook in batches on a hot griddle.",
            servings: 12,
            prepTime: 20,
            cookTime: 35,
            ingredients: [],
            user: context.adminUser,
        });

        em.persist([context.basicPancakes, context.bakedChicken, context.partySizePancakes]);

        const recipeIngredients = [
            em.create(RecipeIngredient, { recipe: context.basicPancakes, ingredient: context.flour, quantity: 300, unit: "g" }),
            em.create(RecipeIngredient, { recipe: context.basicPancakes, ingredient: context.sugar, quantity: 30, unit: "g" }),
            em.create(RecipeIngredient, { recipe: context.basicPancakes, ingredient: context.eggs, quantity: 2, unit: "pcs" }),
            em.create(RecipeIngredient, { recipe: context.basicPancakes, ingredient: context.milk, quantity: 400, unit: "ml" }),
            em.create(RecipeIngredient, { recipe: context.bakedChicken, ingredient: context.chicken, quantity: 900, unit: "g" }),
            em.create(RecipeIngredient, { recipe: context.bakedChicken, ingredient: context.salt, quantity: 6, unit: "g" }),
            em.create(RecipeIngredient, { recipe: context.partySizePancakes, ingredient: context.flour, quantity: 4000, unit: "g" }),
            em.create(RecipeIngredient, { recipe: context.partySizePancakes, ingredient: context.sugar, quantity: 300, unit: "g" }),
            em.create(RecipeIngredient, { recipe: context.partySizePancakes, ingredient: context.eggs, quantity: 24, unit: "pcs" }),
            em.create(RecipeIngredient, { recipe: context.partySizePancakes, ingredient: context.milk, quantity: 3000, unit: "ml" }),
        ];

        em.persist(recipeIngredients);
    }
}
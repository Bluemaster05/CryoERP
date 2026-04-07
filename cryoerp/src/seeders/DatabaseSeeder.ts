import { EntityManager } from "@mikro-orm/postgresql";
import { Seeder } from "@mikro-orm/seeder";
import { InventoryService } from "../inventory/inventory.service";
import { LocationsService } from "../locations/locations.service";
import { RecipesService } from "../recipes/recipes.service";
import { IngredientsService } from "../ingredients/ingredients.service";
import { Inject, Injectable } from "@nestjs/common";
import { IngredientCategory } from "../ingredients/enums/ingredient-category.enum";
import { LocationType } from "../locations/enums/location-type.enum";
import { Recipe } from "src/recipes/entities/recipe.entity";

@Injectable()
export class DatabaseSeeder extends Seeder {

    async run(em: EntityManager) {
        const now = new Date();
        const before = new Date(now);
        before.setDate(now.getDate() - 7);
        const inSevenDays = new Date(now);
        inSevenDays.setDate(now.getDate() + 7);
        const inThirtyDays = new Date(now);
        inThirtyDays.setDate(now.getDate() + 30);

        // em.create(Recipe, {
        //     name: 'Test Recipe',
        //     description: 'A simple test recipe',
        //     instructions: 'Mix ingredients and cook.',
        //     servings: 2,
        // })




        // Add locations
        const fridge = await this.locationsService.create({
            name: 'Main Fridge',
            type: LocationType.FRIDGE,
            description: 'Everyday refrigerated items',
        });
        const pantry = await this.locationsService.create({
            name: 'Dry Pantry',
            type: LocationType.PANTRY,
            description: 'Shelf-stable dry goods',
        });
        const freezer = await this.locationsService.create({
            name: 'Chest Freezer',
            type: LocationType.FREEZER,
            description: 'Frozen proteins and leftovers',
        });
    
        // Add ingredients
        const flour = await this.ingredientsService.create({
            name: 'All-Purpose Flour',
            category: IngredientCategory.GRAIN,
            defaultUnit: 'g',
        });
        const sugar = await this.ingredientsService.create({
            name: 'Granulated Sugar',
            category: IngredientCategory.OTHER,
            defaultUnit: 'g',
        });
        const eggs = await this.ingredientsService.create({
            name: 'Eggs',
            category: IngredientCategory.DAIRY,
            defaultUnit: 'pcs',
        });
        const milk = await this.ingredientsService.create({
            name: 'Whole Milk',
            category: IngredientCategory.DAIRY,
            defaultUnit: 'ml',
        });
        const chicken = await this.ingredientsService.create({
            name: 'Chicken Breast',
            category: IngredientCategory.PROTEIN,
            defaultUnit: 'g',
        });
        const salt = await this.ingredientsService.create({
            name: 'Sea Salt',
            category: IngredientCategory.SPICE,
            defaultUnit: 'g',
        });
    
        // Add inventory items
        await this.inventoryService.create({
            ingredientId: flour.id,
            quantity: 2500,
            unit: 'g',
            locationId: pantry.id,
            purchaseDate: now,
            expirationDate: before,
            notes: 'Large baking bag',
        });
        await this.inventoryService.create({
            ingredientId: sugar.id,
            quantity: 1200,
            unit: 'g',
            locationId: pantry.id,
            purchaseDate: now,
            expirationDate: before,
        });
        await this.inventoryService.create({
            ingredientId: eggs.id,
            quantity: 1,
            unit: 'pcs',
            locationId: fridge.id,
            expirationDate: inSevenDays,
            purchaseDate: now,
        });
        await this.inventoryService.create({
            ingredientId: milk.id,
            quantity: 2000,
            unit: 'ml',
            locationId: fridge.id,
            expirationDate: inSevenDays,
            purchaseDate: now,
        });
        await this.inventoryService.create({
            ingredientId: chicken.id,
            quantity: 1500,
            unit: 'g',
            locationId: freezer.id,
            expirationDate: inThirtyDays,
            purchaseDate: now,
        });
        await this.inventoryService.create({
            ingredientId: salt.id,
            quantity: 500,
            unit: 'g',
            locationId: pantry.id,
            purchaseDate: now,
        });
    
        // Add recipes
        await this.recipesService.create({
            name: 'Basic Pancakes',
            description: 'Simple fluffy pancakes for breakfast.',
            instructions:
            'Whisk dry ingredients, add eggs and milk, then cook scoops on a hot skillet until golden on both sides.',
            servings: 4,
            prepTime: 10,
            cookTime: 15,
            ingredients: [
            { ingredientId: flour.id, quantity: 300, unit: 'g' },
            { ingredientId: sugar.id, quantity: 30, unit: 'g' },
            { ingredientId: eggs.id, quantity: 2, unit: 'pcs' },
            { ingredientId: milk.id, quantity: 400, unit: 'ml' },
            ],
        });
    
        await this.recipesService.create({
            name: 'Simple Baked Chicken',
            description: 'Seasoned chicken breast baked until tender.',
            instructions:
            'Season chicken with salt, place in baking dish, and bake at 400F until internal temperature reaches 165F.',
            servings: 3,
            prepTime: 10,
            cookTime: 25,
            ingredients: [
            { ingredientId: chicken.id, quantity: 900, unit: 'g' },
            { ingredientId: salt.id, quantity: 6, unit: 'g' },
            ],
        });
    
        // Intentionally understocked recipe for availability testing
        await this.recipesService.create({
            name: 'Party-Size Pancakes',
            description:
            'Oversized pancake batch that should fail availability checks with current seed inventory.',
            instructions:
            'Mix flour, sugar, eggs, and milk into a batter and cook in batches on a hot griddle.',
            servings: 12,
            prepTime: 20,
            cookTime: 35,
            ingredients: [
            { ingredientId: flour.id, quantity: 4000, unit: 'g' },
            { ingredientId: sugar.id, quantity: 300, unit: 'g' },
            { ingredientId: eggs.id, quantity: 24, unit: 'pcs' },
            { ingredientId: milk.id, quantity: 3000, unit: 'ml' },
            ],
        });
    }
}
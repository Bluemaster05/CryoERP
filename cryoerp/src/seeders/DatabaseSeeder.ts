import { EntityManager } from "@mikro-orm/postgresql";
import { Seeder } from "@mikro-orm/seeder";
import { IngredientSeeder } from "./IngredientSeeder";
import { InventorySeeder } from "./InventorySeeder";
import { LocationSeeder } from "./LocationSeeder";
import { RecipeSeeder } from "./RecipeSeeder";
import { UserSeeder } from "./UserSeeder";

export class DatabaseSeeder extends Seeder {

    async run(em: EntityManager) {
        

        await this.call(em, [
            UserSeeder,
            LocationSeeder,
            IngredientSeeder,
            InventorySeeder,
            RecipeSeeder,
        ]);
    }
}
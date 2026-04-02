import { Entity, ManyToOne, PrimaryKey, Property } from "@mikro-orm/core";
import { Recipe } from "./recipe.entity";
import { Ingredient } from "../../ingredients/entities/ingredient.entity";

@Entity()
export class RecipeIngredient {
    @PrimaryKey()
    id!: number;

    @ManyToOne(() => Recipe, { hidden: true })
    recipe: Recipe;

    @ManyToOne(() => Ingredient)
    ingredient: Ingredient;

    @Property({ unsigned: true })
    quantity: number;

    @Property({ length: 20 })
    unit: string;

}
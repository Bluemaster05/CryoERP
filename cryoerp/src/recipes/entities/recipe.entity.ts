import { Cascade, Collection, Entity, OneToMany, PrimaryKey, Property } from "@mikro-orm/core";
import { RecipeIngredient } from "./recipe-ingredient.entity";

@Entity()
export class Recipe {
    @PrimaryKey()
    id: number;

    @OneToMany(() => RecipeIngredient, recipeIngredient => recipeIngredient.recipe, { cascade: [Cascade.ALL], orphanRemoval: true })
    ingredients: Collection<RecipeIngredient>;
    
    @Property({ length: 255 })
    name!: string;

    @Property({ length: 1000, type: "varchar(1000)" })
    description!: string;

    @Property( { type: 'text' })
    instructions!: string;

    @Property({ unsigned: true })
    servings!: number;

    @Property({ unsigned: true })
    prepTime!: number;

    @Property({ unsigned: true })
    cookTime!: number;

    @Property({ onCreate: () => new Date() })
    createdAt?: Date = new Date();

    @Property({ onUpdate: () => new Date() })
    updatedAt?: Date = new Date();
}

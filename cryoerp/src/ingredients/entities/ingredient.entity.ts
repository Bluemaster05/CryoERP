import { Enum, PrimaryKey, Property, Entity } from '@mikro-orm/core';
import { IngredientCategory } from '../enums/ingredient-category.enum';

@Entity()
export class Ingredient {
  @PrimaryKey({ autoincrement: true })
  id!: number;

  @Property({ length: 100 })
  name!: string;

  @Enum(() => IngredientCategory)
  category!: IngredientCategory;

  @Property({ length: 20 })
  defaultUnit!: string;

  @Property({ nullable: true, unique: true, length: 14 })
  barCode?: string;

  @Property({ onCreate: () => new Date() })
  createdAt?: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt?: Date = new Date();
}

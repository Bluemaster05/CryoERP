import { ManyToOne, PrimaryKey, Property, Entity } from '@mikro-orm/core';
import { Ingredient } from '../../ingredients/entities/ingredient.entity';
import { Location } from '../../locations/entities/location.entity';

@Entity()
export class InventoryItem {
  @PrimaryKey()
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
  createdAt?: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt?: Date = new Date();
}

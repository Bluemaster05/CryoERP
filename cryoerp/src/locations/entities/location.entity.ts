import { Enum, PrimaryKey, Property, Entity, OneToMany, Collection, ManyToOne } from '@mikro-orm/core';
import { LocationType } from '../enums/location-type.enum';
import { InventoryItem } from '../../inventory/entities/inventory.entity';
import { User } from '../../user/user.entity';



@Entity()
export class Location {
  @PrimaryKey()
  id!: number;

  @Property({ length: 50 })
  name!: string;

  @Enum(() => LocationType)
  type!: LocationType;

  @Property({ nullable: true, length: 500 })
  description?: string;

  @Property({ onCreate: () => new Date() })
  createdAt?: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt?: Date = new Date();

  @OneToMany(() => InventoryItem, (item) => item.location)
  inventoryItems = new Collection<InventoryItem>(this);

  @ManyToOne(() => User, { nullable: true })
  user?: User;
}

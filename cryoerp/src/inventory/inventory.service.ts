import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateInventoryItemDto } from './dto/create-inventory.dto';
import { UpdateInventoryItemDto } from './dto/update-inventory.dto';
import { EntityManager, wrap } from '@mikro-orm/postgresql';
import { IngredientsService } from '../ingredients/ingredients.service';
import { LocationsService } from '../locations/locations.service';
import { InventoryItem } from './entities/inventory.entity';
import { Location } from 'src/locations/entities/location.entity';

@Injectable()
export class InventoryService {
  constructor(
    private readonly em: EntityManager,
    private readonly locationsService: LocationsService,
    private readonly ingredientsService: IngredientsService,
  ) { }

  async create(createInventoryDto: CreateInventoryItemDto) {
    const location = await this.locationsService.findOne(
      createInventoryDto.locationId,
    );
    const ingredient = await this.ingredientsService.findOne(
      createInventoryDto.ingredientId,
    );
    const inventory = this.em.create(InventoryItem, {
      ...createInventoryDto, //Hoping not an issue. def test
      location,
      ingredient,
    });
    this.em.persist(inventory);
    await this.em.flush();
    return inventory;
  }

  async findAll() {
    return await this.em.findAll(InventoryItem, {
      populate: ['location', 'ingredient'],
    });
  }

  async findOne(id: number) {
    const inventory = await this.em.findOne(
      InventoryItem,
      { id },
      { populate: ['location', 'ingredient'] },
    );
    if (!inventory) {
      throw new NotFoundException();
    }
    return inventory;
  }

  async update(id: number, updateInventoryItemDto: UpdateInventoryItemDto) {
    const inventory = await this.em.findOne(
      InventoryItem,
      { id },
      { populate: ['location', 'ingredient'] },
    );
    if (!inventory) {
      throw new NotFoundException();
    }

    const newInventory = wrap(inventory).assign<InventoryItem>({
      ...updateInventoryItemDto,
      location: {
        id: updateInventoryItemDto.locationId ?? inventory.location.id,
      },
      ingredient: {
        id: updateInventoryItemDto.ingredientId ?? inventory.ingredient.id,
      },
    });

    console.log(newInventory)

    await this.em.persist(inventory).flush();
    return inventory;
  }

  async remove(id: number) {
    const inventory = await this.findOne(id);
    this.em.remove(inventory);
    await this.em.flush();
    return `This action removes a #${id} inventory`;
  }
}

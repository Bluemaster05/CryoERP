import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateInventoryDto } from './dto/create-inventory.dto';
import { UpdateInventoryDto } from './dto/update-inventory.dto';
import { EntityManager } from '@mikro-orm/postgresql'
import { IngredientsService } from 'src/ingredients/ingredients.service';
import { LocationsService } from 'src/locations/locations.service';
import { Inventory } from './entities/inventory.entity';

@Injectable()
export class InventoryService {
  constructor(
    private readonly em: EntityManager,
    private readonly locationsService: LocationsService,
    private readonly ingredientsService: IngredientsService,
  ) {}
  
  async create(createInventoryDto: CreateInventoryDto) {
    const location = await this.locationsService.findOne(createInventoryDto.locationId);
    const ingredient = await this.ingredientsService.findOne(createInventoryDto.ingredientId);
    const inventory = this.em.create(Inventory, {
      ...createInventoryDto, //Hoping not an issue. def test
      location,
      ingredient,
    });
    this.em.persist(inventory);
    await this.em.flush();
    return inventory;
  }

  async findAll() {
    return await this.em.findAll(Inventory);
  }

  async findOne(id: number) {
    const inventory = await this.em.findOne(Inventory, { id }, ['location', 'ingredient']);
    if (!inventory) {
      throw new NotFoundException()
    }
    return inventory;
  }

  update(id: number, updateInventoryDto: UpdateInventoryDto) {
    return `This action updates a #${id} inventory`;
  }

  remove(id: number) {
    return `This action removes a #${id} inventory`;
  }
}

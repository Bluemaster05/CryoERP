import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateInventoryItemDto } from './dto/create-inventory.dto';
import { UpdateInventoryItemDto } from './dto/update-inventory.dto';
import { EntityManager, wrap, FilterQuery, FindOptions } from '@mikro-orm/postgresql';
import { IngredientsService } from '../ingredients/ingredients.service';
import { LocationsService } from '../locations/locations.service';
import { InventoryItem } from './entities/inventory.entity';
import { LocationSummary } from './interfaces/location-summary';
import { raw } from '@mikro-orm/core';
import { type JwtPayload } from '../common/types/JwtPayload.interface';
import { CurrentUser } from '../common/decorators/currentUser.decorator';
@Injectable()
export class InventoryService {
  constructor(
    private readonly em: EntityManager,
    private readonly locationsService: LocationsService,
    private readonly ingredientsService: IngredientsService,
  ) { }

  async create(createInventoryDto: CreateInventoryItemDto,user: JwtPayload) {
    const location = await this.locationsService.findOne(
      createInventoryDto.locationId,
      user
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

  async findAll(user: JwtPayload) {
    return await this.em.find(InventoryItem, {
      location: { user: { id: user.id } },
    }, {
      populate: ['location', 'ingredient'],
    });
  }

  async findExpiringSoon(days: number, user: JwtPayload) {
    const now = new Date();
    const soon = new Date();
    soon.setDate(now.getDate() + days);

    const filter: FilterQuery<InventoryItem> = {
      expirationDate: { $gte: now, $lte: soon },
      location: { user: user.id},
    };

    const options: FindOptions<InventoryItem, "location" | "ingredient"> = { //make sure this is populated / this was diff than his provided code
      populate: ['location', 'ingredient'],
      orderBy: { expirationDate: 'asc' },
    };

    return await this.em.find(InventoryItem, filter, options);
  }

  async getSummary(user: JwtPayload) {
    const qb = this.em.createQueryBuilder(InventoryItem, 'item');
    const results: LocationSummary[] = await qb
      .select([
        'location.id AS locationId',
        'location.name AS locationName',
        raw('COUNT(item.id) AS "itemCount"'),
        raw('SUM(item.quantity) AS "totalQuantity"'),
        raw('SUM(CASE WHEN item.expiration_date < now() THEN 1 ELSE 0 END) AS "expiredCount"'),
      ])
      .leftJoin('item.location', 'location')
      .where('location.user_id = ? ', [user.id])
      .groupBy([
        'location.id',
        'location.name',
      ])
      .execute();

    return results;

  }

  async findOne(id: number, user: JwtPayload) {
    const inventory = await this.em.findOne(
      InventoryItem,
      { id, location: { user: user.id } },
      { populate: ['location', 'ingredient'] },
    );
    if (!inventory) {
      throw new NotFoundException();
    }
    return inventory;
  }

  async update(id: number, updateInventoryItemDto: UpdateInventoryItemDto, user: JwtPayload) {
    const inventory = await this.em.findOne(
      InventoryItem,
      { id, location: { user: user.id } },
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

  async remove(id: number, user: JwtPayload) {
    const inventory = await this.findOne(id, user);
    this.em.remove(inventory);
    await this.em.flush();
    return `This action removes a #${id} inventory`;
  }
}

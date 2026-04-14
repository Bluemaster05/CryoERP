import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
import { EntityManager, FilterQuery, wrap } from '@mikro-orm/postgresql';
import { Location } from './entities/location.entity';
import { LocationQueryDto } from './dto/query-location.dto';
import { InventoryItem } from '../inventory/entities/inventory.entity';
import { JwtPayload } from '../common/types/JwtPayload.interface';
import { User } from '../user/user.entity';

@Injectable()
export class LocationsService {
  constructor(
    private readonly em: EntityManager
  ) {}

  async create(createLocationDto: CreateLocationDto, user: JwtPayload) {
    const fetchedUser = await this.em.findOneOrFail(User, { id: user.id });
    const location = this.em.create(Location, { ...createLocationDto, user: fetchedUser });
    this.em.persist(location);
    await this.em.flush();
    return location;
  }

  async findAll(query: LocationQueryDto, user: JwtPayload) {
    const fetchedUser = await this.em.findOneOrFail(User, { id: user.id });
    const filters: FilterQuery<Location> = {};

    if (query.type) {
      filters.type = query.type;
    }
    filters.user = fetchedUser;

    return await this.em.find(Location, filters);
  }

  async findOne(id: number | undefined, user: JwtPayload) {
    const fetchedUser = await this.em.findOneOrFail(User, { id: user.id });
    const location = await this.em.findOne(Location, { id, user: fetchedUser }, { populate: ['inventoryItems', 'inventoryItems.ingredient'] });
    if (!location) {
      throw new NotFoundException();
    }
    return location;
  }

  async update(id: number, updateLocationDto: UpdateLocationDto, user: JwtPayload) {
    const fetchedUser = await this.em.findOneOrFail(User, { id: user.id });
    const location = await this.findOne(id, user);
    wrap(location).assign(updateLocationDto);
    await this.em.flush();
    return location;
  }

  async remove(id: number, user: JwtPayload) {
    const fetchedUser = await this.em.findOneOrFail(User, { id: user.id });
    const location = await this.findOne(id, user);
    const refrences = await this.em.count(InventoryItem, { location: { id } }); //shouldnt need user check
    if (refrences > 0) {
      throw new ConflictException(
        'Location is still referenced by inventory items',
      );
    }
    try {
      this.em.remove(location);
      await this.em.flush();
      return location;
    } catch (error) {
      throw new ConflictException(
        'Location is still referenced by other tables',
      );
    }
  }
}

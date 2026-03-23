import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
import { EntityManager, wrap } from '@mikro-orm/postgresql';
import { Location } from './entities/location.entity';
import { LocationQueryDto } from './dto/query-location.dto';

@Injectable()
export class LocationsService {
  constructor(private readonly em: EntityManager) {}

  async create(createLocationDto: CreateLocationDto) {
    const location = this.em.create(Location, createLocationDto);
    this.em.persist(location);
    await this.em.flush();
    return location;
  }

  async findAll(query: LocationQueryDto) {
    return await this.em.find(Location, query);
  }

  async findOne(id: number) {
    const location = await this.em.findOne(Location, { id });
    if (!location) {
      throw new NotFoundException()
    };
    return location;
  }

  async update(id: number, updateLocationDto: UpdateLocationDto) {
    const location = await this.findOne(id);
    wrap(location).assign(updateLocationDto);
    await this.em.flush();
    return location;
  }

  async remove(id: number) {
    const location = await this.findOne(id);
    this.em.remove(location);
    await this.em.flush();
    return location;
  }
}

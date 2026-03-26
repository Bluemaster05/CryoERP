import { Test, TestingModule } from '@nestjs/testing';
import { LocationsService } from './locations.service';
import { EntityManager } from '@mikro-orm/postgresql';
import { CreateLocationDto } from './dto/create-location.dto';
import { LocationType } from './enums/location-type.enum';
import { NotFoundException } from '@nestjs/common';
import { count } from 'console';

jest.mock('@mikro-orm/postgresql', () => {
  const actual = jest.requireActual('@mikro-orm/postgresql');
  return {
    ...actual,
    wrap: (entity: Record<string, unknown>) => ({
      assign: (data: Record<string, unknown>) => Object.assign(entity, data),
    }),
  };
});

describe('LocationsService', () => {
  let service: LocationsService;
  const mockEm = {
  find: jest.fn(),
  findOne: jest.fn(),
  findOneOrFail: jest.fn(),
  create: jest.fn(),
  persistAndFlush: jest.fn(),
  persist: jest.fn(), //Not in prompt but needed for create() test
  removeAndFlush: jest.fn(),
  remove: jest.fn(),
  flush: jest.fn(),
  count: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LocationsService,
        {
          provide: EntityManager,
          useValue: mockEm,
        },
      ],
    }).compile();

    service = module.get<LocationsService>(LocationsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('create() calls em.persistAndFlush() and retuirns the created location', async () => {
    const createLocationDto: CreateLocationDto = { name: 'Test Location', type: LocationType.FREEZER };
    const createdLocation = { id: 1, ...createLocationDto };
    mockEm.create.mockReturnValue(createdLocation);
    // mockEm.persist.mockResolvedValue(createdLocation);

    const result = await service.create(createLocationDto);

    expect(mockEm.persist).toHaveBeenCalled();
    expect(mockEm.flush).toHaveBeenCalled();
    expect(result).toEqual(createdLocation);
  });

  it('findAll() returns all locations', async () => {
    const locations = [{ id: 1, name: 'Test Location', type: LocationType.FREEZER }, { id: 2, name: 'Another Location', type: LocationType.CABINET }];
    mockEm.find.mockResolvedValue(locations);

    const result = await service.findAll({});

    expect(result).toEqual(locations);
  });

  it("findAll() with type filter returns only locations of that type", async () => {
    const locations = [
      { id: 1, name: 'Freezer Location', type: LocationType.FREEZER },
    ];
    mockEm.find.mockResolvedValue(locations);

    const result = await service.findAll({ type: LocationType.FREEZER });

    expect(result).toEqual([{ id: 1, name: 'Freezer Location', type: LocationType.FREEZER }]);
  });

  it('findOne() throws NotFound exception if location not found', async () => {
    mockEm.findOne.mockResolvedValue(null);

    try {
      await service.findOne(1);
      fail('Expected NotFoundException to be thrown');
    } catch (error) {
      expect(error).toBeInstanceOf(NotFoundException);
    }
  });

  it('update() applies DTO Changes and flushes', async () => {
    const existingLocation = { id: 1, name: 'Old Name', type: LocationType.FREEZER, inventoryItems: [] };
    const updateLocationDto = { name: 'New Name' };
    mockEm.findOne.mockResolvedValue(existingLocation);

    const result = await service.update(1, updateLocationDto);

    expect(existingLocation.name).toBe('New Name');
    expect(mockEm.flush).toHaveBeenCalled();
    expect(result).toEqual(existingLocation);
  });

  it('remove() finds and removes the location', async () => {
    const existingLocation = { id: 1, name: 'Test Location', type: LocationType.FREEZER, inventoryItems: [] };
    mockEm.findOne.mockResolvedValue(existingLocation);
    mockEm.count.mockResolvedValue(0);

    const result = await service.remove(1);

    expect(mockEm.remove).toHaveBeenCalledWith(existingLocation);
    expect(mockEm.flush).toHaveBeenCalled();
    expect(result).toEqual(existingLocation);
  });
  
});



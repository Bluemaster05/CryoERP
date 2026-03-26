import { Test, TestingModule } from '@nestjs/testing';
import { LocationsController } from './locations.controller';
import { LocationsService } from './locations.service';
import { create } from 'domain';
import { LocationType } from './enums/location-type.enum';

describe('LocationsController', () => {
  let controller: LocationsController;
  const mockLocationsService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LocationsController],
      providers: [
        {
          provide: LocationsService,
          useValue: mockLocationsService,
        },
      ],
    }).compile();

    controller = module.get<LocationsController>(LocationsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('create() calls service.create with correct data', async () => {
    const createLocationDto = { name: 'Test Location', type: LocationType.FREEZER };
    mockLocationsService.create.mockResolvedValue({ id: 1, ...createLocationDto });

    const result = await controller.create(createLocationDto);

    expect(mockLocationsService.create).toHaveBeenCalledWith(createLocationDto);
    expect(result).toEqual({ id: 1, ...createLocationDto });
  });

  it('findAll() calls service.findAll with correct query', async () => {
    const query = { type: LocationType.FREEZER };
    mockLocationsService.findAll.mockResolvedValue([{ id: 1, name: 'Test Location', type: LocationType.FREEZER }]);
    const result = await controller.findAll(query);
    expect(mockLocationsService.findAll).toHaveBeenCalledWith(query);
    expect(result).toEqual([{ id: 1, name: 'Test Location', type: LocationType.FREEZER }]);
  });

  it('findOne() calls service.findOne with correct id', async () => {
    mockLocationsService.findOne.mockResolvedValue({ id: 1, name: 'Test Location', type: LocationType.FREEZER });
    const result = await controller.findOne("1");
    expect(mockLocationsService.findOne).toHaveBeenCalledWith(1);
    expect(result).toEqual({ id: 1, name: 'Test Location', type: LocationType.FREEZER });
  });

  it('update() calls service.update with correct id and data', async () => {
    const updateLocationDto = { name: 'Updated Location', type: LocationType.CABINET };
    mockLocationsService.update.mockResolvedValue({ id: 1, ...updateLocationDto });
    
    const result = await controller.update("1", updateLocationDto);
    
    expect(mockLocationsService.update).toHaveBeenCalledWith(1, updateLocationDto);
    expect(result).toEqual({ id: 1, ...updateLocationDto });
  });

  it('remove() calls service.remove with correct id', async () => {
    mockLocationsService.remove.mockResolvedValue("item removed");

    const result = await controller.remove("1");
    expect(mockLocationsService.remove).toHaveBeenCalledWith(1);
    expect(result).toEqual("item removed");
  });



});

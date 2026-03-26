import { Test, TestingModule } from '@nestjs/testing';
import { InventoryService } from './inventory.service';
import { EntityManager } from '@mikro-orm/postgresql';
import { LocationsService } from '../locations/locations.service';
import { IngredientsService } from '../ingredients/ingredients.service';
import { NotFoundException } from '@nestjs/common';

jest.mock('@mikro-orm/postgresql', () => {
  const actual = jest.requireActual('@mikro-orm/postgresql');
  return {
    ...actual,
    wrap: (entity: Record<string, unknown>) => ({
      assign: (data: Record<string, unknown>) => Object.assign(entity, data),
    }),
  };
});

describe('InventoryService', () => {
  let service: InventoryService;
  const mockEntityManager = {
    create: jest.fn(),
    persist: jest.fn(),
    flush: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
  };
  const mockLocationsService = {
    findOne: jest.fn(),
  };
  const mockIngredientsService = {
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InventoryService,
        {
          provide: EntityManager,
          useValue: mockEntityManager,
        },
        {
          provide: LocationsService,
          useValue: mockLocationsService,
        },
        {
          provide: IngredientsService,
          useValue: mockIngredientsService,
        },
      ],
    }).compile();

    service = module.get<InventoryService>(InventoryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('create() calls em.create, em.persist, and em.flush with correct data', async () => {
    const createInventoryDto = { ingredientId: 1, locationId: 1, quantity: 10, unit: 'kg' };
    const createdInventoryItem = { id: 1, ...createInventoryDto };
    mockIngredientsService.findOne.mockResolvedValue({ id: 1, name: 'Test Ingredient', barCode: '1234567890', category: 'Test Category', defaultUnit: 'kg' });
    mockLocationsService.findOne.mockResolvedValue({ id: 1, name: 'Test Location', type: 'Test Type' });
    mockEntityManager.create.mockReturnValue(createdInventoryItem);

    const result = await service.create(createInventoryDto);

    expect(mockEntityManager.create).toHaveBeenCalled();
    expect(mockEntityManager.persist).toHaveBeenCalled();
    expect(mockEntityManager.flush).toHaveBeenCalled();
    expect(result).toEqual(createdInventoryItem);
  });

  it('create() throws NotFoundException if ingredient does not exist', async () => {
    const createInventoryDto = { ingredientId: 999, locationId: 1, quantity: 10, unit: 'kg' };
    mockIngredientsService.findOne.mockResolvedValue(null);
    mockLocationsService.findOne.mockResolvedValue({ id: 1, name: 'Test Location', type: 'Test Type' });

    try {
      await service.create(createInventoryDto);
    } catch (error) {
      expect(error.status).toBe(404);
      expect(error).toBeInstanceOf(NotFoundException);
    }
  });

  it('findAll() populates ingredient and location data', async () => {
    const inventoryItems = [{ id: 1, ingredient: { id: 1, name: 'Test Ingredient', barCode: '1234567890', category: 'Test Category', defaultUnit: 'kg' }, location: { id: 1, name: 'Test Location', type: 'Test Type' }, quantity: 10, unit: 'kg' }];
    const expectedResult = [{
      id: 1,
      ingredient: { id: 1, name: 'Test Ingredient', barCode: '1234567890', category: 'Test Category', defaultUnit: 'kg' },
      location: { id: 1, name: 'Test Location', type: 'Test Type' },
      quantity: 10,
      unit: 'kg',
    }];
    mockEntityManager.findAll.mockResolvedValue(inventoryItems);
    mockIngredientsService.findOne.mockResolvedValue({ id: 1, name: 'Test Ingredient', barCode: '1234567890', category: 'Test Category', defaultUnit: 'kg' });
    mockLocationsService.findOne.mockResolvedValue({ id: 1, name: 'Test Location', type: 'Test Type' });

    const result = await service.findAll();

    expect(result).toEqual(expectedResult);
  });

it('update() resolves new entity refrences when IDs change', async () => {
    const existingInventoryItem = { id: 1, ingredientId: 1, locationId: 1, quantity: 10, unit: 'kg' };
    const updateInventoryItemDto = { ingredientId: 2, locationId: 2, quantity: 20, unit: 'g' };
    const updatedInventoryItem = { id: 1, ...updateInventoryItemDto };
    mockEntityManager.findOne.mockResolvedValue(existingInventoryItem);
    mockIngredientsService.findOne.mockResolvedValue({ id: 2, name: 'Updated Ingredient', barCode: '0987654321', category: 'Updated Category', defaultUnit: 'g' });
    mockLocationsService.findOne.mockResolvedValue({ id: 2, name: 'Updated Location', type: 'Updated Type' });
    mockEntityManager.create.mockReturnValue(updatedInventoryItem);

    const result = await service.update(1, updateInventoryItemDto);

    expect(mockEntityManager.findOne).toHaveBeenCalled();
    expect(mockEntityManager.create).toHaveBeenCalled();
    expect(mockEntityManager.flush).toHaveBeenCalled();
    expect(result).toEqual(updatedInventoryItem);
  });

  it('remove() finds and removes the inventory item', async () => {
    const existingInventoryItem = { id: 1, ingredientId: 1, locationId: 1, quantity: 10, unit: 'kg' };
    mockEntityManager.findOne.mockResolvedValue(existingInventoryItem);
    mockEntityManager.remove.mockReturnValue(null);

    const result = await service.remove(1);

    expect(mockEntityManager.remove).toHaveBeenCalledWith(existingInventoryItem);
    expect(mockEntityManager.flush).toHaveBeenCalled();
    expect(result).toEqual("This action removes a #1 inventory");
  });
});

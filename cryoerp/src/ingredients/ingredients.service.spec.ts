import { Test, TestingModule } from '@nestjs/testing';
import { IngredientsService } from './ingredients.service';
import { EntityManager } from '@mikro-orm/postgresql';
import { CreateIngredientDto } from './dto/create-ingredient.dto';
import { IngredientCategory } from './enums/ingredient-category.enum';
import { Ingredient } from './entities/ingredient.entity';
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

describe('IngredientsService', () => {
  let service: IngredientsService;
  const mockEntityManager = {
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
        IngredientsService,
        {
          provide: EntityManager,
          useValue: mockEntityManager,
        },
      ],
    }).compile();

    service = module.get<IngredientsService>(IngredientsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('create() calls em.persist and returns the created ingredient', async () => {
    const createIngredientDto: CreateIngredientDto = { name: 'Test Ingredient', barcode: '1234567890', category: IngredientCategory.BEVERAGE, defaultUnit: 'ml' };
    const createdIngredient = { id: 1, ...createIngredientDto };
    mockEntityManager.create.mockReturnValue(createdIngredient);
    
    const result = await service.create(createIngredientDto);

    expect(mockEntityManager.persist).toHaveBeenCalledWith(createdIngredient);
    expect(mockEntityManager.flush).toHaveBeenCalled();
    expect(result).toEqual(createdIngredient);
  });

  it('findAll() calls em.find with correct filters', async () => {
    const query = { category: IngredientCategory.BEVERAGE, search: 'Test' };
    const expectedFilters = {
      category: IngredientCategory.BEVERAGE,
      name: { $ilike: `%${query.search}%` },
    };
    mockEntityManager.find.mockResolvedValue([{ id: 1, name: 'Test Ingredient', barcode: '1234567890', category: IngredientCategory.BEVERAGE, defaultUnit: 'ml' }]);
    
    const result = await service.findAll(query);

    expect(mockEntityManager.find).toHaveBeenCalledWith(Ingredient, expectedFilters);
    expect(result).toEqual([{ id: 1, name: 'Test Ingredient', barcode: '1234567890', category: IngredientCategory.BEVERAGE, defaultUnit: 'ml' }]);
  });

  it('findBybarcode() calls em.findOne with correct barcode', async () => {
    const barcode = '1234567890';
    const expectedIngredient = { id: 1, name: 'Test Ingredient', barcode: barcode, category: IngredientCategory.BEVERAGE, defaultUnit: 'ml' };
    mockEntityManager.findOne.mockResolvedValue(expectedIngredient);
    const result = await service.findByBarcode(barcode);
    expect(mockEntityManager.findOne).toHaveBeenCalledWith(Ingredient, { barcode: barcode });
    expect(result).toEqual(expectedIngredient);
  });

  it('findBybarcode() throws NotFoundException if ingredient not found', async () => {
    const barcode = '1234567890';
    mockEntityManager.findOne.mockResolvedValue(null);
    try {
      await service.findByBarcode(barcode);
    } catch (error) {
      expect(error.status).toBe(404);
      expect(error).toBeInstanceOf(NotFoundException);
    }
  });

  it('remove() finds and removes the ingredient', async () => {
    const id = 1;
    const ingredient = { id, name: 'Test Ingredient', barcode: '1234567890', category: IngredientCategory.BEVERAGE, defaultUnit: 'ml' };
    mockEntityManager.findOne.mockResolvedValue(ingredient);
    mockEntityManager.count.mockResolvedValue(0);

    const result = await service.remove(id);

    expect(mockEntityManager.remove).toHaveBeenCalledWith(ingredient);
    expect(mockEntityManager.flush).toHaveBeenCalled();
    expect(result).toEqual(ingredient);
  });

});

import { Test, TestingModule } from '@nestjs/testing';
import { RecipesService } from './recipes.service';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { EntityManager } from '@mikro-orm/postgresql';
import { IngredientsService } from '../ingredients/ingredients.service';

jest.mock('@mikro-orm/postgresql', () => {
  const actual = jest.requireActual('@mikro-orm/postgresql');
  return {
    ...actual,
    wrap: (entity: Record<string, unknown>) => ({
      assign: (data: Record<string, unknown>) => Object.assign(entity, data),
    }),
  };
});


describe('RecipesService', () => {
  let service: RecipesService;
  const flushFromPersist = jest.fn();
  const flushFromRemove = jest.fn();
  const mockEm = {
    find: jest.fn(),
    findOne: jest.fn(),
    findOneOrFail: jest.fn(),
    create: jest.fn(),
    persistAndFlush: jest.fn(),
    persist: jest.fn(),
    removeAndFlush: jest.fn(),
    remove: jest.fn(),
    flush: jest.fn(),
    count: jest.fn(),
  };
  const mockIngredientsService = {
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    mockEm.persist.mockReturnValue({ flush: flushFromPersist });
    mockEm.remove.mockReturnValue({ flush: flushFromRemove });

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RecipesService,
        {
          provide: EntityManager,
          useValue: mockEm,
        },
        {
          provide: IngredientsService,
          useValue: mockIngredientsService,
        },
      ],
    }).compile();

    service = module.get<RecipesService>(RecipesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('create() persists a new recipe and returns it', async () => {
    const createRecipeDto: CreateRecipeDto = { name: 'Test Recipe', description: 'A test recipe', instructions: 'Test instructions', servings: 4, prepTime: 30, cookTime: 60, ingredients: [] };
    const createdRecipe = {
      id: 1,
      ...createRecipeDto,
      ingredients: {
        add: jest.fn(),
      },
    };
    mockEm.create.mockReturnValue(createdRecipe);
    const result = await service.create(createRecipeDto);

    expect(mockEm.create).toHaveBeenCalledWith(expect.anything(), { ...createRecipeDto, ingredients: [] });
    expect(mockEm.persist).toHaveBeenCalledWith(createdRecipe);
    expect(flushFromPersist).toHaveBeenCalled();
    expect(result).toEqual(createdRecipe);
  });

  it('create() throws an error if ingredient is not found', async () => {
    const createRecipeDto: CreateRecipeDto = {
      name: 'Test Recipe',
      description: 'A test recipe',
      instructions: 'Test instructions',
      servings: 4,
      prepTime: 30,
      cookTime: 60,
      ingredients: [
        {
          ingredientId: 123,
          quantity: 100,
          unit: 'g',
        },
      ],
    };
    const createdRecipe = {
      id: 1,
      ...createRecipeDto,
      ingredients: {
        add: jest.fn(),
      },
    };
    mockEm.create.mockReturnValue(createdRecipe);
    mockIngredientsService.findOne.mockRejectedValue(new Error('Ingredient not found'));

    await expect(service.create(createRecipeDto)).rejects.toThrow();
  });

  it('findAll() returns all recipes with populated ingredients', async () => {
    const recipes = [{ id: 1, name: 'Test Recipe', description: 'A test recipe' }, { id: 2, name: 'Another Recipe', description: 'Another test recipe' }];
    mockEm.find.mockResolvedValue(recipes);
    const result = await service.findAll();

    expect(mockEm.find).toHaveBeenCalledWith(expect.anything(), {}, { populate: ['ingredients', 'ingredients.ingredient'] });
    expect(result).toEqual(recipes);
  });

  it('findOne() throws an error if recipe is not found', async () => {
    mockEm.findOne.mockResolvedValue(null);
    await expect(service.findOne(1)).rejects.toThrow();
  });

  it('remove() removes the recipe and its recipe ingredients andcascade deleted', async () => {
    const recipe = { id: 1, name: 'Test Recipe', description: 'A test recipe' };
    mockEm.findOne.mockResolvedValue(recipe);
    await service.remove(1);
    expect(mockEm.remove).toHaveBeenCalledWith(recipe);
    expect(flushFromRemove).toHaveBeenCalled();
  });

});

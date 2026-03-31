import { Test, TestingModule } from '@nestjs/testing';
import { IngredientsController } from './ingredients.controller';
import { IngredientsService } from './ingredients.service';
import { IngredientCategory } from './enums/ingredient-category.enum';

describe('IngredientsController', () => {
  let controller: IngredientsController;
  const mockIngredientsService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findByBarcode: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IngredientsController],
      providers: [
        {
          provide: IngredientsService,
          useValue: mockIngredientsService,
        },
      ],
    }).compile();

    controller = module.get<IngredientsController>(IngredientsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('create() calls service.create with correct data', async () => {
      const createIngredientDto = { name: 'Test Ingredient', barcode: '1234567890', category: IngredientCategory.BEVERAGE, defaultUnit: 'ml' };
      mockIngredientsService.create.mockResolvedValue({ id: 1, ...createIngredientDto });
  
      const result = await controller.create(createIngredientDto);
  
      expect(mockIngredientsService.create).toHaveBeenCalledWith(createIngredientDto);
      expect(result).toEqual({ id: 1, ...createIngredientDto });
    });
  
    it('findAll() calls service.findAll with correct query', async () => {
      const query = { category: IngredientCategory.BEVERAGE };
      mockIngredientsService.findAll.mockResolvedValue([{ id: 1, name: 'Test Ingredient', barcode: '1234567890', category: IngredientCategory.BEVERAGE, defaultUnit: 'ml' }]);
      const result = await controller.findAll(query);
      expect(mockIngredientsService.findAll).toHaveBeenCalledWith(query);
      expect(result).toEqual([{ id: 1, name: 'Test Ingredient', barcode: '1234567890', category: IngredientCategory.BEVERAGE, defaultUnit: 'ml' }]);
    });
  
    it('update() calls service.update with correct id and data', async () => {
      const updateIngredientDto = { name: 'Updated Ingredient', barcode: '0987654321', category: IngredientCategory.BEVERAGE, defaultUnit: 'ml' };
      mockIngredientsService.update.mockResolvedValue({ id: 1, ...updateIngredientDto });
      
      const result = await controller.update("1", updateIngredientDto);
      
      expect(mockIngredientsService.update).toHaveBeenCalledWith(1, updateIngredientDto);
      expect(result).toEqual({ id: 1, ...updateIngredientDto });
    });
  
    it('remove() calls service.remove with correct id', async () => {
      mockIngredientsService.remove.mockResolvedValue("item removed");
  
      const result = await controller.remove("1");
      expect(mockIngredientsService.remove).toHaveBeenCalledWith(1);
      expect(result).toEqual("item removed");
    });

    it('findBybarcode() calls service.findBybarcode with correct barcode', async () => {
      const barcode = '1234567890';
      const expectedIngredient = { id: 1, name: 'Test Ingredient', barcode: barcode, category: IngredientCategory.BEVERAGE, defaultUnit: 'ml' };
      mockIngredientsService.findByBarcode.mockResolvedValue(expectedIngredient);
      const result = await controller.findByBarcode(barcode);
      expect(mockIngredientsService.findByBarcode).toHaveBeenCalledWith(barcode);
      expect(result).toEqual(expectedIngredient);
    });
});

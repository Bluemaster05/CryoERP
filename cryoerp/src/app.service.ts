import { Injectable } from '@nestjs/common';
import { IngredientsService } from './ingredients/ingredients.service';
import { LocationsService } from './locations/locations.service';
import { RecipesService } from './recipes/recipes.service';
import { InventoryService } from './inventory/inventory.service';
import { IngredientCategory } from './ingredients/enums/ingredient-category.enum';
import { LocationType } from './locations/enums/location-type.enum';

@Injectable()
export class AppService {

  constructor(
    private readonly ingredientsService: IngredientsService,
    private readonly inventoryService: InventoryService,
    private readonly recipesService: RecipesService,
    private readonly locationsService: LocationsService,
  ) {}
  
  getHello(): string {
    return 'Hello World!';
  }
}

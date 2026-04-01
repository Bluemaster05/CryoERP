import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RecipesService } from './recipes.service';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { UpdateRecipeDto } from './dto/update-recipe.dto';

@Controller('recipes')
export class RecipesController {
  constructor(private readonly recipesService: RecipesService) {}

  @Post()
  create(@Body() createRecipeDto: CreateRecipeDto) {
    return this.recipesService.create(createRecipeDto);
  }

  @Get()
  findAll() {
    return this.recipesService.findAll();
  }

  @Get('available')
  async getAllAvailableRecipes() {
    return this.recipesService.getAllAvailableRecipes();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.recipesService.findOne(+id);
  }

  @Get(':id/availability')
  getAvailability(@Param('id') id: string) {
    return this.recipesService.getAvailablityForRecipe(+id);
  }

  @Get(':id/shopping-list')
  async getShoppingList(@Param('id') id: string) {
    const availability = await this.recipesService.getAvailablityForRecipe(+id);
    const filtered = availability.ingredients.filter(i => i.available < i.required);

    return {
      recipeId: availability.recipeId,
      recipeName: availability.recipeName,
      ingredients: filtered.map(i => {
        return {
          ingredientId: i.ingredientId,
          ingredientName: i.ingredientName,
          required: i.required,
          available: i.available,
          needed: i.required - i.available,
          unit: i.requiredUnit,
        }
      }),
    };
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRecipeDto: UpdateRecipeDto) {
    return this.recipesService.update(+id, updateRecipeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.recipesService.remove(+id);
  }
}

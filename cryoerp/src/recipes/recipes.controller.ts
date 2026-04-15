import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { RecipesService } from './recipes.service';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { UpdateRecipeDto } from './dto/update-recipe.dto';
import { type JwtPayload } from '../common/types/JwtPayload.interface';
import { CurrentUser } from '../common/decorators/currentUser.decorator';

@Controller('recipes')
export class RecipesController {
  constructor(private readonly recipesService: RecipesService) {}

  @Post()
  create(@Body() createRecipeDto: CreateRecipeDto, @CurrentUser() user: JwtPayload) {
    return this.recipesService.create(createRecipeDto, user);
  }

  @Get()
  findAll(@CurrentUser() user: JwtPayload) {
    return this.recipesService.findAll(user);
  }

  @Get('available')
  async getAllAvailableRecipes(@CurrentUser() user: JwtPayload) {
    return this.recipesService.getAllAvailableRecipes(user);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: JwtPayload) {
    return this.recipesService.findOne(id, user);
  }

  @Get(':id/availability')
  getAvailability(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: JwtPayload) {
    return this.recipesService.getAvailablityForRecipe(id, user);
  }

  @Get(':id/shopping-list')
  async getShoppingList(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: JwtPayload) {
    const availability = await this.recipesService.getAvailablityForRecipe(id, user);
    const filtered = availability.ingredients.filter(i => i.available < i.required);

    return {
      recipeId: availability.recipeId,
      recipeName: availability.recipeName,
      items: filtered.map(i => {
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
  update(@Param('id', ParseIntPipe) id: number, @Body() updateRecipeDto: UpdateRecipeDto, @CurrentUser() user: JwtPayload) {
    return this.recipesService.update(id, updateRecipeDto, user);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: JwtPayload) {
    return this.recipesService.remove(id, user);
  }
}

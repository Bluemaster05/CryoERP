import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { RecipesService } from './recipes.service';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { UpdateRecipeDto } from './dto/update-recipe.dto';
import { type JwtPayload } from '../common/types/JwtPayload.interface';
import { CurrentUser } from '../common/decorators/currentUser.decorator';
import { ApiBody, ApiCookieAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { RecipeResponseDto } from './dto/recipe-response.dto';
import { AvailableRecipeResponseDto } from './dto/available-recipe-response.dto';
import { AvailabilityRecipeResponseDto } from './dto/availability-recipe-response.dto';
import { ShoppingListResponseDto } from './dto/shopping-list-response.dto';
import { ErrorResponseDto } from '../common/dto/error-response.dto';

@ApiTags('Recipes')
@Controller('recipes')
export class RecipesController {
  constructor(private readonly recipesService: RecipesService) {}

  @Post()
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Create a new recipe' })
  @ApiBody({ type: CreateRecipeDto, description: 'The data required to create a new recipe' })
  @ApiResponse({ status: 201, description: 'The recipe that has been successfully created.', type: RecipeResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request', type: ErrorResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  @ApiResponse({ status: 404, description: 'Id not found', type: ErrorResponseDto })
  create(@Body() createRecipeDto: CreateRecipeDto, @CurrentUser() user: JwtPayload) {
    return this.recipesService.create(createRecipeDto, user);
  }

  @Get()
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Get a list of all recipes for the current user' })
  @ApiResponse({ status: 200, description: 'List of recipes', type: [RecipeResponseDto] })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  findAll(@CurrentUser() user: JwtPayload) {
    return this.recipesService.findAll(user);
  }

  @Get('available')
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Get a list of all recipes that can be made with the current inventory' })
  @ApiResponse({ status: 200, description: 'List of available recipes', type: [AvailableRecipeResponseDto] })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  async getAllAvailableRecipes(@CurrentUser() user: JwtPayload) {
    return this.recipesService.getAllAvailableRecipes(user);
  }

  @Get(':id')
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Get a specific recipe by its ID' })
  @ApiParam({ name: 'id', description: 'The ID of the recipe to retrieve', type: Number })
  @ApiResponse({ status: 200, description: 'The recipe with the specified ID', type: RecipeResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  @ApiResponse({ status: 404, description: 'Id not found', type: ErrorResponseDto })
  findOne(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: JwtPayload) {
    return this.recipesService.findOne(id, user);
  }

  @Get(':id/availability')
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Get the availability of ingredients for a specific recipe' })
  @ApiParam({ name: 'id', description: 'The ID of the recipe to check availability for', type: Number })
  @ApiResponse({ status: 200, description: 'The availability of ingredients for the specified recipe', type: AvailabilityRecipeResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  @ApiResponse({ status: 404, description: 'Id not found', type: ErrorResponseDto })
  getAvailability(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: JwtPayload) {
    return this.recipesService.getAvailablityForRecipe(id, user);
  }

  @Get(':id/shopping-list')
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Get a shopping list of ingredients that need to be purchased for a specific recipe' })
  @ApiParam({ name: 'id', description: 'The ID of the recipe for which to generate a shopping list', type: Number })
  @ApiResponse({ status: 200, description: 'A shopping list of ingredients that need to be purchased for the specified recipe', type: ShoppingListResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  @ApiResponse({ status: 404, description: 'Id not found', type: ErrorResponseDto })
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
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Update a specific recipe by its ID' })
  @ApiParam({ name: 'id', description: 'The ID of the recipe to update', type: Number })
  @ApiBody({ type: UpdateRecipeDto, description: 'The data required to update an existing recipe' })
  @ApiResponse({ status: 200, description: 'The recipe that has been successfully updated.', type: RecipeResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request', type: ErrorResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  @ApiResponse({ status: 404, description: 'Id not found', type: ErrorResponseDto })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateRecipeDto: UpdateRecipeDto, @CurrentUser() user: JwtPayload) {
    return this.recipesService.update(id, updateRecipeDto, user);
  }

  @Delete(':id')
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Remove a specific recipe by its ID' })
  @ApiParam({ name: 'id', description: 'The ID of the recipe to delete', type: Number })
  @ApiResponse({ status: 200, description: 'The recipe that has been successfully removed.', type: RecipeResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  @ApiResponse({ status: 404, description: 'Id not found', type: ErrorResponseDto })
  @ApiResponse({ status: 409, description: 'Conflict', type: ErrorResponseDto })
  remove(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: JwtPayload) {
    return this.recipesService.remove(id, user);
  }
}

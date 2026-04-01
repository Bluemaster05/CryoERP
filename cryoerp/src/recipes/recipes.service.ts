import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { UpdateRecipeDto } from './dto/update-recipe.dto';
import { EntityManager, Loaded, raw, wrap } from '@mikro-orm/postgresql';
import { Recipe } from './entities/recipe.entity';
import { IngredientsService } from 'src/ingredients/ingredients.service';
import { RecipeIngredient } from './entities/recipe-ingredient.entity';
import { Ingredient } from 'src/ingredients/entities/ingredient.entity';
import { InventoryItem } from 'src/inventory/entities/inventory.entity';
import { AvailableRecipe } from './interfaces/AvailableRecipe';

@Injectable()
export class RecipesService {
  constructor(
    private readonly em: EntityManager,
    private readonly ingredientsService: IngredientsService,
  ){}
  async create(createRecipeDto: CreateRecipeDto) {
    const recipe = this.em.create(Recipe, {...createRecipeDto, ingredients: []});
    for (const ingredientDto of createRecipeDto.ingredients) {
      const ingredient = await this.ingredientsService.findOne(ingredientDto.ingredientId);
      const recipeIngredient = this.em.create(RecipeIngredient, { ...ingredientDto, ingredient, recipe});
      recipe.ingredients.add(recipeIngredient);
    }
    await this.em.persist(recipe).flush();
    return recipe;
  }

  findAll() {
    return this.em.find(Recipe, {}, { populate: ['ingredients', 'ingredients.ingredient'] });
  }

  async findOne(id: number) {
    const recipe = await this.em.findOne(Recipe, id, { populate: ['ingredients', 'ingredients.ingredient'] });
    if (!recipe) {
      throw new NotFoundException('Recipe not found');
    }
    return recipe;
  }

  async getAvailablityForRecipe(id: number) {
    const recipe = await this.findOne(id);
    const ingredientIds = recipe.ingredients.getItems().map(ri => ri.ingredient.id);
    const inventoryItems = await this.em.find(InventoryItem, { ingredient: {
      $in: ingredientIds
    }})
    
      const availableMap = new Map<number, number>();
      for (const item of inventoryItems) {
        const ingId = item.ingredient.id;
        const current = availableMap.get(ingId) ?? 0;
        availableMap.set(ingId, current + item.quantity);
      }
      
      const ingredients = recipe.ingredients.getItems().map(ri => {
        const available = availableMap.get(ri.ingredient.id) ?? 0;
        return {
          ingredientId: ri.ingredient.id,
          ingredientName: ri.ingredient.name,
          required: ri.quantity,
          requiredUnit: ri.unit,
          available,
          sufficient: available >= ri.quantity
        };
      });

      return {
        recipeId: recipe.id,
        recipeName: recipe.name,
        ingredients,
        canMake: ingredients.every(i => i.sufficient)
      }
  }

  async getAllAvailableRecipes() {
    const results = await this.em.createQueryBuilder(Recipe, 'r')
      .select(['r.id', 'r.name', 'r.servings', 'r.prepTime', 'r.cookTime'])
      .addSelect(raw('count(ri.id) as ingredientCount'))
      .join('r.ingredients', 'ri')
      .groupBy('r.id')
      .having(`count(ri.id) = sum(case when coalesce(
        (select sum(ii.quantity) from inventory_item ii
        where ii.ingredient_id = ri.ingredient_id), 0
        ) >= ri.quantity then 1 else 0 end)`)
      .execute() as unknown as Promise<AvailableRecipe[]>; // see if works
      
      return results;
  }

  async update(id: number, updateRecipeDto: UpdateRecipeDto) {
    const recipe = await this.findOne(id);
    const recipeIngredients: Loaded<RecipeIngredient, never, "*", never>[] = [];
    if (updateRecipeDto.ingredients) {
      for (const ingredientDto of updateRecipeDto.ingredients) {
        const ingredient = await this.ingredientsService.findOne(ingredientDto.ingredientId);
        const recipeIngredient = this.em.create(RecipeIngredient, { ...ingredientDto, ingredient, recipe });
        recipeIngredients.push(recipeIngredient);
      }

      wrap(recipe).assign({
        ...updateRecipeDto,
        ingredients: recipeIngredients
      });
    } else {
      wrap(recipe).assign(updateRecipeDto);
    }
    this.em.flush();

    return recipe;
  }

  async remove(id: number) {
    const recipe = await this.findOne(id);
    await this.em.remove(recipe).flush();
  }
}

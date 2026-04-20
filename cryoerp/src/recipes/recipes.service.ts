import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { UpdateRecipeDto } from './dto/update-recipe.dto';
import { EntityManager, Loaded, raw, wrap } from '@mikro-orm/postgresql';
import { Recipe } from './entities/recipe.entity';
import { IngredientsService } from '../ingredients/ingredients.service';
import { RecipeIngredient } from './entities/recipe-ingredient.entity';
import { InventoryItem } from '../inventory/entities/inventory.entity';
import { AvailableRecipe } from './interfaces/AvailableRecipe';
import { UserService } from '../user/user.service';
import { JwtPayload } from '../common/types/JwtPayload.interface';
import { User } from '../user/user.entity';

@Injectable()
export class RecipesService {
  constructor(
    private readonly em: EntityManager,
    private readonly ingredientsService: IngredientsService,
  ){}
  async create(createRecipeDto: CreateRecipeDto, user: JwtPayload) {
    const fetchedUser = await this.em.findOneOrFail(User, { id: user.id });
    const recipe = this.em.create(Recipe, {...createRecipeDto, user: fetchedUser, ingredients: []});
    for (const ingredientDto of createRecipeDto.ingredients) {
      const ingredient = await this.ingredientsService.findOne(ingredientDto.ingredientId);
      const recipeIngredient = this.em.create(RecipeIngredient, { ...ingredientDto, ingredient, recipe});
      recipe.ingredients.add(recipeIngredient);
    }
    await this.em.persist(recipe).flush();
    return recipe;
  }

  findAll(user: JwtPayload) {
    return this.em.find(Recipe, { user: { id: user.id } }, { populate: ['ingredients', 'ingredients.ingredient'] });
  }

  async findOne(id: number, user: JwtPayload) {    
    const recipe = await this.em.findOne(Recipe, { id, user: { id: user.id } }, { populate: ['ingredients', 'ingredients.ingredient'] });
    if (!recipe) {
      throw new NotFoundException('Recipe not found');
    }
    return recipe;
  }

  async getAvailablityForRecipe(id: number, user: JwtPayload) {
    const recipe = await this.findOne(id, user);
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
      console.log('Available Map:', availableMap);
      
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

  async getAllAvailableRecipes(user: JwtPayload) {
    const results = await (this.em.createQueryBuilder(Recipe, 'r')
      .select(['r.id', 'r.name', 'r.servings', 'r.prep_time', 'r.cook_time'])
      .addSelect(raw('count(ri.id) as "ingredientCount"'))
      .join('r.ingredients', 'ri')
      .where('r.user_id = ?', [user.id])
      .groupBy('r.id')
      .having(`count(ri.id) = sum(case when coalesce(
        (select sum(ii.quantity) from inventory_item ii
        where ii.ingredient_id = ri.ingredient_id), 0
        ) >= ri.quantity then 1 else 0 end)`)
      .execute() as Promise<AvailableRecipe[]>); // see if works
      console.log(results);
      return results;
  }

  async update(id: number, updateRecipeDto: UpdateRecipeDto, user: JwtPayload) {
    const recipe = await this.findOne(id, user);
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
    await this.em.flush();

    return this.findOne(id, user);
  }

  async remove(id: number, user: JwtPayload) {
    const recipe = await this.findOne(id, user);
    await this.em.remove(recipe).flush();
    return recipe;
  }
}

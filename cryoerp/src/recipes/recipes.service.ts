import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { UpdateRecipeDto } from './dto/update-recipe.dto';
import { EntityManager, Loaded, wrap } from '@mikro-orm/postgresql';
import { Recipe } from './entities/recipe.entity';
import { IngredientsService } from 'src/ingredients/ingredients.service';
import { RecipeIngredient } from './entities/recipe-ingredient.entity';
import { Ingredient } from 'src/ingredients/entities/ingredient.entity';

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

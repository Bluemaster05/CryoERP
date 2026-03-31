import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateIngredientDto } from './dto/create-ingredient.dto';
import { UpdateIngredientDto } from './dto/update-ingredient.dto';
import { EntityManager, wrap, FilterQuery } from '@mikro-orm/postgresql';
import { Ingredient } from './entities/ingredient.entity';
import { IngredientQueryDto } from './dto/query-ingredient.dto';
import { RecipeIngredient } from 'src/recipes/entities/recipe-ingredient.entity';
import { InventoryItem } from 'src/inventory/entities/inventory.entity';

@Injectable()
export class IngredientsService {
  constructor(private readonly em: EntityManager) {}

  async create(createIngredientDto: CreateIngredientDto) {
    const ingredient = this.em.create(Ingredient, createIngredientDto);
    this.em.persist(ingredient);
    await this.em.flush();
    return ingredient;
  }

  async findAll(query: IngredientQueryDto) {
    const filters: FilterQuery<Ingredient> = {};
    if (query.category) {
      filters.category = query.category;
    }

    if (query.search) {
      filters.name = { $ilike: `%${query.search}%` };
    }
    return await this.em.find(Ingredient, filters);
  }

  async findByBarcode(code: string) {
    const ingredient = await this.em.findOne(Ingredient, { barcode: code });
    if (!ingredient) {
      throw new NotFoundException();
    }
    return ingredient;
  }

  async findOne(id: number | undefined) {
    const ingredient = await this.em.findOne(Ingredient, { id });
    if (!ingredient) {
      throw new NotFoundException();
    }
    return ingredient;
  }

  async update(id: number, updateIngredientDto: UpdateIngredientDto) {
    const ingredient = await this.findOne(id);
    wrap(ingredient).assign(updateIngredientDto);
    await this.em.flush();
    return ingredient;
  }

  async remove(id: number) {
    const ingredient = await this.findOne(id);
    
    const InventoryReferences = await this.em.count(InventoryItem, {
      ingredient: { id },
    });
    if (InventoryReferences > 0) {
      throw new ConflictException(
        'Ingredient is still referenced by inventory items',
      );
    }

    const RecipeReferences = await this.em.count(RecipeIngredient, {
      ingredient: { id },
      
    });
    if (RecipeReferences > 0) {
      throw new ConflictException(
        'Ingredient is still referenced by recipe ingredients',
      );
    }

    try {
      this.em.remove(ingredient);
      await this.em.flush();
      return ingredient;
    } catch (error) {
      throw new ConflictException(
        'Ingredient is likely referenced by other tables or database error occurred',
      );
    }
  }
}

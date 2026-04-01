import { Module } from '@nestjs/common';
import { RecipesService } from './recipes.service';
import { RecipesController } from './recipes.controller';
import { IngredientsModule } from 'src/ingredients/ingredients.module';

@Module({
  controllers: [RecipesController],
  providers: [RecipesService],
  exports: [RecipesService],
  imports: [IngredientsModule]
})
export class RecipesModule {}

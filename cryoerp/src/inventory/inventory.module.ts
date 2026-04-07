import { Module } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { InventoryController } from './inventory.controller';
import { IngredientsModule } from '../ingredients/ingredients.module';
import { LocationsModule } from '../locations/locations.module';
import { InventoryTasksService } from './inventory-tasks/inventory-tasks.service';

@Module({
  controllers: [InventoryController],
  providers: [InventoryService, InventoryTasksService],
  exports: [InventoryService],
  imports: [IngredientsModule, LocationsModule],
})
export class InventoryModule {}

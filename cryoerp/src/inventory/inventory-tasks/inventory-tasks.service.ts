import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Logger } from '@nestjs/common';
import { InventoryItem } from '../entities/inventory.entity';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class InventoryTasksService {
    private readonly logger: Logger;

    constructor(private readonly em: EntityManager) {
        this.logger = new Logger(InventoryTasksService.name);
    }
    
    @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
    async handleExpiredItems() {
        const em = this.em.fork();
        const expireditems = await em.find(InventoryItem, { expirationDate: { $lte: new Date() } }, { populate: ['ingredient'] })
        if (expireditems.length <= 0) {
            this.logger.log('No expired items found.');
            return;
        }

        for (const item of expireditems) {
            this.logger.warn(`Expired item in inventory: ${item.ingredient.name} (ID: ${item.id}), expired on ${item.expirationDate?.toISOString()}`);
        }
        this.logger.warn(`Total expired items found: ${expireditems.length}. Consider removing them from inventory.`);
    }

    @Cron(CronExpression.EVERY_HOUR)
    async handleLowStockItems() {
        const em = this.em.fork();
        const lowitems = await em.find(InventoryItem, { quantity: { $lte: 2 } }, { populate: ['ingredient', 'location'] })
        for (const item of lowitems) {
            this.logger.warn(`Low stock item in inventory: ${item.ingredient.name} (ID: ${item.id}), quantity: ${item.quantity}`);
        }
        this.logger.warn(`Total low stock items found: ${lowitems.length}. Consider reordering them.`);
    }

}

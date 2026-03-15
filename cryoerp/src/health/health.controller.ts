import { MikroORM } from '@mikro-orm/postgresql';
import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';

@Controller('health')
export class HealthController {
    constructor(private readonly orm: MikroORM) { }

    @Get()
    async checkHealth() {
        const connection = await this.orm.isConnected();

        if (!connection) {
            throw new ServiceUnavailableException({
                status: 'ok',
                database: "disconnected",
                timestamp: new Date().toISOString()
            });
        }

        return {
            status: 'ok',
            database: "connected",
            timestamp: new Date().toISOString()
        };
    }
}

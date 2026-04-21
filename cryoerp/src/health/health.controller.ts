import { MikroORM } from '@mikro-orm/postgresql';
import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { Public } from '../common/decorators/public.decorator';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { HealthResponseDto } from './dto/health-response.dto';
import { HealthResponseBadDto } from './dto/health-response-bad.dto';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(private readonly orm: MikroORM) {}
  @Public()
  @ApiOperation({ summary: 'Check the health of the application and database connection' })
  @ApiResponse({ status: 200, description: 'Application and database are healthy', type: HealthResponseDto })
  @ApiResponse({ status: 503, description: 'Service is unavailable, database connection failed', type: HealthResponseBadDto })
  @Get()
  async checkHealth() {
    const connection = await this.orm.isConnected();

    if (!connection) {
      throw new ServiceUnavailableException({
        status: 'ok',
        database: 'disconnected',
        timestamp: new Date().toISOString(),
      });
    }

    return {
      status: 'ok',
      database: 'connected',
      timestamp: new Date().toISOString(),
    };
  }
}

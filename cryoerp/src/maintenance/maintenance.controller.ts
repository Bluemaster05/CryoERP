import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { MaintenanceService } from './maintenance.service';
import { Public } from '../common/decorators/public.decorator';
import { ApiBody, ApiOperation, ApiResponse, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { MaintananceStatusResponseDto } from './dto/maintenance-status-response.dto';
import { SetMaintenanceStatusDto } from './dto/set-maintenance-status.dto';
import { MaintenanceApiKeyGuard } from './maintenance-api-key.guard';

@ApiTags('Maintenance')
@Controller('maintenance')
export class MaintenanceController {
    constructor(
        private readonly maintenanceService: MaintenanceService,
    ) {}

    @Public()
    @Get('status')
    @ApiOperation({ summary: 'Get the current maintenance status of the application' })
    @ApiResponse({ status: 200, description: 'The current maintenance status of the application', type: MaintananceStatusResponseDto })
    getStatus() {
        return this.maintenanceService.getStatus();
    }

    @Public()
    @Post('status')
    @UseGuards(MaintenanceApiKeyGuard)
    @ApiSecurity('api-key')
    @ApiOperation({ summary: 'Set the maintenance status of the application' })
    @ApiBody({ type: SetMaintenanceStatusDto, description: 'The data required to set the maintenance status of the application' })
    @ApiResponse({ status: 201, description: 'The updated maintenance status of the application', type: MaintananceStatusResponseDto })
    @ApiResponse({ status: 400, description: 'Bad Request' })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    setStatus(@Body() setMaintenanceStatusDto: SetMaintenanceStatusDto) {
        return this.maintenanceService.setStatus(setMaintenanceStatusDto.mode, setMaintenanceStatusDto.reason, setMaintenanceStatusDto.scheduledStartTime);
    }
}

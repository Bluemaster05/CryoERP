import { Injectable } from '@nestjs/common';
import { MaintenanceMode } from './enums/MaintenanceMode.enum';
import { MaintenanceState } from './interface/MaintenanceState.interface';

@Injectable()
export class MaintenanceService {
    private state: MaintenanceState = {
        mode: MaintenanceMode.NORMAL,
        updatedAt: new Date().toISOString(),
    }

    getStatus(): MaintenanceState {
        return { ...this.state };
    }

    setStatus(mode: MaintenanceMode, reason?: string, scheduledStartTime?: string): MaintenanceState {
        this.state = {
            mode,
            reason,
            scheduledStartTime,
            updatedAt: new Date().toISOString(),
        }
        return { ...this.state };
    }
}

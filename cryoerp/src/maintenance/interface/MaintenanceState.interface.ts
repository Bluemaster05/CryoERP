import { MaintenanceMode } from "../enums/MaintenanceMode.enum";

export interface MaintenanceState {
    mode: MaintenanceMode;
    reason?: string;
    scheduledStartTime?: string;
    updatedAt: string;
}
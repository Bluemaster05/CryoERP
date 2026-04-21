import { CallHandler, ExecutionContext, Injectable, NestInterceptor, ServiceUnavailableException } from "@nestjs/common";
import { MaintenanceService } from "./maintenance.service";
import { Observable } from "rxjs";
import { MaintenanceMode } from "./enums/MaintenanceMode.enum";
import { stat } from "fs";

@Injectable()
export class MaintenanceInterceptor implements NestInterceptor {
    constructor (
        private readonly maintenanceService: MaintenanceService,
    ) { }

    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const status = this.maintenanceService.getStatus();
        if (status.mode === MaintenanceMode.MAINTENANCE) {
            return next.handle();
        }

        const request = context.switchToHttp().getRequest();
        const method = request.method;
        const url: string = request.url;

        const isAllowed = url.startsWith('/api/maintenance') || 
            (method === 'GET' &&
                url.startsWith('/api/health'));

        if (isAllowed) {
            return next.handle();
        }

        throw new ServiceUnavailableException({
            statusCode: 503,
            message: status.reason || 'System is under maintenance',
            mode: status.mode,
            scheduledStartTime: status.scheduledStartTime,
        })
    }
}
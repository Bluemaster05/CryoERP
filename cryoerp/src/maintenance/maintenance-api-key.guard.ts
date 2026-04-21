import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Observable } from "rxjs";
import * as crypto from 'crypto';

@Injectable()
export class MaintenanceApiKeyGuard implements CanActivate {
    constructor(
        private readonly configService: ConfigService,
    ) { }

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const apiKey = request.headers['x-api-key'];
        const expectedKey = this.configService.getOrThrow<string>('MAINTENANCE_API_KEY');
        if (apiKey && apiKey.length !== expectedKey.length) {
            throw new UnauthorizedException('Invalid maintenance API key');
        }
        if (
            !apiKey ||
            !crypto.timingSafeEqual(Buffer.from(apiKey), Buffer.from(expectedKey))) {
            throw new UnauthorizedException('Invalid maintenance API key');
        }
        return true;
    }
}
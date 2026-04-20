import { CanActivate, Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Reflector } from "@nestjs/core";
import { timingSafeEqual } from "crypto";

@Injectable()
export class ApiKeyGuard implements CanActivate {
    constructor(
        private readonly configService: ConfigService,
        private readonly reflector: Reflector
    ) {}
    
    canActivate(context) {
        if (this.reflector.getAllAndOverride('isPublic', [context.getHandler(), context.getClass()])) {
            return true;
        }
        const header = context.switchToHttp().getRequest().headers['x-api-key'];
        const apiKeys = this.configService.getOrThrow('API_KEYS').split(',');

        if (!header || !apiKeys) {
            throw new UnauthorizedException("Get outta mey swamp you dirty ogre");
        }

        
        for (const apiKey of apiKeys) {
            if (header.length !== apiKey.length) {
                continue;
            }
            if (timingSafeEqual(Buffer.from(header), Buffer.from(apiKey))) {
                return true;
            }

        }

        throw new UnauthorizedException("Get outta mey swamp you dirty ogre");
    }


}
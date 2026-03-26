import { NestInterceptor, ExecutionContext, CallHandler } from "@nestjs/common";
import { Observable } from "rxjs";
import { tap } from "rxjs/operators";

export class QueryPerformanceInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const start = Date.now();
        return next.handle().pipe(
            tap(() => {
                const duration = Date.now() - start;
                const request = context.switchToHttp().getRequest();
                const method = request.method;
                const url = request.url;
                const statusCode = context.switchToHttp().getResponse().statusCode;
                console.log(`[QueryPerformance] ${method} ${url} ${statusCode} ${duration}ms `);
            }),
        );
    }
}
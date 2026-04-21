import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { HealthModule } from './health/health.module';
import { LocationsModule } from './locations/locations.module';
import { IngredientsModule } from './ingredients/ingredients.module';
import { InventoryModule } from './inventory/inventory.module';
import mikroOrmConfig from './mikro-orm.config';
import { QueryPerformanceInterceptor } from './common/interceptors/query-performance.interceptor';
import { RecipesModule } from './recipes/recipes.module';
import { ApiKeyGuard } from './common/guards/api-key.guard';
import { ScheduleModule } from '@nestjs/schedule';
import { DatabaseSeeder } from './seeders/DatabaseSeeder';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { RolesGuard } from './auth/roles.guard';
import { doubleCsrfProtection } from './csrf.config';
import { envValidationSchema } from './config/env.validation';
import { MaintenanceModule } from './maintenance/maintenance.module';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { MaintenanceInterceptor } from './maintenance/maintenance.interceptor';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    ConfigModule.forRoot({ 
      isGlobal: true,
      validationSchema: envValidationSchema,
      validationOptions: {
        abortEarly: false,
      }
    }),
    MikroOrmModule.forRoot(mikroOrmConfig),
    HealthModule,
    LocationsModule,
    IngredientsModule,
    InventoryModule,
    RecipesModule,
    UserModule,
    AuthModule,
    MaintenanceModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: 'APP_INTERCEPTOR',
      useClass: QueryPerformanceInterceptor,
    },
    {
      provide: 'APP_GUARD',
      useClass: JwtAuthGuard,
    },
    {
      provide: 'APP_GUARD',
      useClass: RolesGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: MaintenanceInterceptor,
    }
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(doubleCsrfProtection)
      .exclude('auth/login', 'auth/register', 'auth/csrf-token', 'maintenance/status')
      .forRoutes('*');
  }
}

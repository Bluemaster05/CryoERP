import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { MikroORM } from '@mikro-orm/postgresql';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import helmet from 'helmet';
import { InventoryItem } from 'src/inventory/entities/inventory.entity';

describe('InventoryController (e2e)', () => {
  let app: INestApplication<App>;
  let orm: MikroORM;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    app.use(helmet());
    app.enableCors({
      origin: ['http://localhost:5173'],
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
      credentials: true,
    });

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    app.setGlobalPrefix('api');

    await app.init();
});

beforeEach(async () => {
      orm = app.get(MikroORM);
    await orm.schema.refreshDatabase();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/api/inventory Full workthrough', async () => {
    const ingredientResponse = await request(app.getHttpServer())
      .post('/api/ingredients')
      .send({ name: 'Test Ingredient', barcode: '1234567890', category: 'BEVERAGE', defaultUnit: 'ml' })
      .expect(201);

      expect(ingredientResponse.body).toEqual({
        id: expect.any(Number),
        name: 'Test Ingredient',
        barcode: '1234567890',
        category: 'BEVERAGE',
        defaultUnit: 'ml',
        createdAt: expect.any(String),
        updatedAt: expect.any(String)
      });

    const locationResponse = await request(app.getHttpServer())
      .post('/api/locations')
      .send({ name: 'Test Location', type: 'CABINET' })
      .expect(201);

    expect(locationResponse.body).toEqual({
        id: expect.any(Number),
        name: 'Test Location',
        type: 'CABINET',
        inventoryItems: [],
        createdAt: expect.any(String),
        updatedAt: expect.any(String)
    });

    const inventoryResponse = await request(app.getHttpServer())
      .post('/api/inventory')
      .send({ ingredientId: ingredientResponse.body.id, locationId: locationResponse.body.id, quantity: 10, unit: 'ml' })
      .expect(201);

    expect(inventoryResponse.body).toEqual({
        id: expect.any(Number),
        ingredient: { id: ingredientResponse.body.id, name: 'Test Ingredient', barcode: '1234567890', category: 'BEVERAGE', defaultUnit: 'ml', createdAt: expect.any(String), updatedAt: expect.any(String) },
        location: { id: locationResponse.body.id, name: 'Test Location', type: 'CABINET', createdAt: expect.any(String), updatedAt: expect.any(String), inventoryItems: expect.any(Array), description: null },
        quantity: 10,
        unit: 'ml',
        createdAt: expect.any(String),
        updatedAt: expect.any(String)
    });

    const deleteLocationResponse = await request(app.getHttpServer())
      .delete(`/api/locations/${locationResponse.body.id}`)
      .expect(409);

      const deleteInventoryResponse = await request(app.getHttpServer())
      .delete(`/api/inventory/${inventoryResponse.body.id}`)
      .expect(200);

      const deleteLocationResponse2 = await request(app.getHttpServer())
      .delete(`/api/locations/${locationResponse.body.id}`)
      .expect(200);
  
  });
});
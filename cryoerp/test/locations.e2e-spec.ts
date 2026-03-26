import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { MikroORM } from '@mikro-orm/postgresql';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import helmet from 'helmet';
import { InventoryItem } from 'src/inventory/entities/inventory.entity';

describe('LocationsController (e2e)', () => {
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

  it('/api/locations (POST)', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/locations')
      .send({ name: 'Test Location', type: 'CABINET' })
      .expect(201);

    expect(response.body).toEqual({
        id: expect.any(Number),
        name: 'Test Location',
        type: 'CABINET',
        inventoryItems: [],
        createdAt: expect.any(String),
        updatedAt: expect.any(String)
    });

    const location = await request(app.getHttpServer())
        .get('/api/locations')
        .expect(200);
    expect(location).toBeDefined();
    expect(location.body).toEqual([
        { id: 1, name: 'Test Location', type: 'CABINET', description: null, createdAt: expect.any(String), updatedAt: expect.any(String) }
    ]);
  });

    it('/api/locations (POST) bad data', async () => {
        const response = await request(app.getHttpServer())
        .post('/api/locations')
        .send({ name: 'Test Location', type: 'INVALID_TYPE' })
        .expect(400);

        expect(response.body).toEqual({
            statusCode: 400,
            message: expect.any(Array),
            error: 'Bad Request'
        });
    });

    it('/api/locations (GET)', async () => {
        await request(app.getHttpServer())
        .post('/api/locations')
        .send({ name: 'Test Location', type: 'CABINET' })
        .expect(201);

        const response = await request(app.getHttpServer())
        .get('/api/locations')
        .expect(200);

        expect(response.body).toEqual([
            { id: 1, name: 'Test Location', type: 'CABINET', description: null, createdAt: expect.any(String), updatedAt: expect.any(String) }
        ]);
    });

    it('/api/locations/:id (GET) ', async () => {
        await request(app.getHttpServer())
        .post('/api/locations')
        .send({ name: 'Test Location', type: 'CABINET' })
        .expect(201);

        const response = await request(app.getHttpServer())
        .get('/api/locations/1')
        .expect(200);

        expect(response.body).toEqual(
            { id: 1, name: 'Test Location', type: 'CABINET', description: null, inventoryItems: [], createdAt: expect.any(String), updatedAt: expect.any(String) }
        ); 
    });

    it('/api/locations/:id (PATCH)', async () => {
        await request(app.getHttpServer())
        .post('/api/locations')
        .send({ name: 'Test Location', type: 'CABINET' })
        .expect(201);

        const response = await request(app.getHttpServer())
        .patch('/api/locations/1')
        .send({ name: 'Updated Location', type: 'FREEZER' })
        .expect(200);

        expect(response.body).toEqual(
            { id: 1, name: 'Updated Location', type: 'FREEZER', description: null, inventoryItems: [], createdAt: expect.any(String), updatedAt: expect.any(String) }
        );
    });

    it('/api/locations/:id (DELETE)', async () => {
        await request(app.getHttpServer())
        .post('/api/locations')
        .send({ name: 'Test Location', type: 'CABINET' })
        .expect(201);

        const response = await request(app.getHttpServer())
        .delete('/api/locations/1')
        .expect(200);

        await request(app.getHttpServer())
        .get('/api/locations/1')
        .expect(404);

    });

    it('/api/locations (GET) 404 on bad id', async () => {
        const response = await request(app.getHttpServer())
        .get('/api/locations/999')
        .expect(404);
    });

    it('/api/locations/:id (Delete) with inventory items should not delete', async () => {
        await request(app.getHttpServer())
          .post('/api/ingredients')
          .send({ name: 'Test Ingredient', barCode: '1234567890', category: 'BEVERAGE', defaultUnit: 'ml' })
          .expect(201);
    
        await request(app.getHttpServer())
          .post('/api/locations')
          .send({ name: 'Test Location', type: 'CABINET' })
          .expect(201);
        
        await request(app.getHttpServer())
          .post('/api/inventory')
          .send({ ingredientId: 1, locationId: 1, quantity: 10, unit: 'ml' })
          .expect(201);
    
        const response = await request(app.getHttpServer())
          .delete('/api/locations/1')
          .expect(409);
    
        expect(response.body).toEqual({
          statusCode: 409,
          message: expect.any(String),
          error: 'Conflict',
        });
      });

});
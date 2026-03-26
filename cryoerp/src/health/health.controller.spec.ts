import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from './health.controller';
import { MikroORM } from '@mikro-orm/postgresql';
import { ServiceUnavailableException } from '@nestjs/common';

describe('HealthController', () => {
  let controller: HealthController;
  const mockOrm = {
    isConnected: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [
        {
          provide: MikroORM,
          useValue: mockOrm,
        },
      ],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it("should return ok and connected when database is connected", async () => {
    mockOrm.isConnected.mockResolvedValue(true);
    const result = await controller.checkHealth();
    expect(result).toEqual({
      status: 'ok',
      database: 'connected',
      timestamp: expect.any(String)
    });
  });

  it("should return ok and disconnected when database is not connected", async () => {
    mockOrm.isConnected.mockResolvedValue(false);

    try {
      await controller.checkHealth();
      fail('Expected ServiceUnavailableException to be thrown');
    } catch (error) {
      expect(error).toBeInstanceOf(ServiceUnavailableException);
      expect((error as ServiceUnavailableException).getStatus()).toBe(503);
      expect((error as ServiceUnavailableException).getResponse()).toEqual({
        status: 'ok',
        database: 'disconnected',
        timestamp: expect.any(String),
      });
    }
  });
});

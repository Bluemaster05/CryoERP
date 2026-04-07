import { Test, TestingModule } from '@nestjs/testing';
import { InventoryTasksService } from './inventory-tasks.service';

describe('InventoryTasksService', () => {
  let service: InventoryTasksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [InventoryTasksService],
    }).compile();

    service = module.get<InventoryTasksService>(InventoryTasksService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

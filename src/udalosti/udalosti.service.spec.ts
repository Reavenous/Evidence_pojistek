import { Test, TestingModule } from '@nestjs/testing';
import { UdalostiService } from './udalosti.service';

describe('UdalostiService', () => {
  let service: UdalostiService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UdalostiService],
    }).compile();

    service = module.get<UdalostiService>(UdalostiService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

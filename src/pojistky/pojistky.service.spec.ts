import { Test, TestingModule } from '@nestjs/testing';
import { PojistkyService } from './pojistky.service';

describe('PojistkyService', () => {
  let service: PojistkyService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PojistkyService],
    }).compile();

    service = module.get<PojistkyService>(PojistkyService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

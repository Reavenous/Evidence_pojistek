import { Test, TestingModule } from '@nestjs/testing';
import { UdalostiController } from './udalosti.controller';
import { UdalostiService } from './udalosti.service';

describe('UdalostiController', () => {
  let controller: UdalostiController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UdalostiController],
      providers: [UdalostiService],
    }).compile();

    controller = module.get<UdalostiController>(UdalostiController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

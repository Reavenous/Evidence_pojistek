import { Test, TestingModule } from '@nestjs/testing';
import { PojistkyController } from './pojistky.controller';
import { PojistkyService } from './pojistky.service';

describe('PojistkyController', () => {
  let controller: PojistkyController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PojistkyController],
      providers: [PojistkyService],
    }).compile();

    controller = module.get<PojistkyController>(PojistkyController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

import { Test, TestingModule } from '@nestjs/testing';
import { EtagesController } from './etages.controller';

describe('EtagesController', () => {
  let controller: EtagesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EtagesController],
    }).compile();

    controller = module.get<EtagesController>(EtagesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

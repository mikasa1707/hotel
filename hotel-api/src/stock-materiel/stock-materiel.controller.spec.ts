import { Test, TestingModule } from '@nestjs/testing';
import { StockMaterielController } from './stock-materiel.controller';

describe('StockMaterielController', () => {
  let controller: StockMaterielController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StockMaterielController],
    }).compile();

    controller = module.get<StockMaterielController>(StockMaterielController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

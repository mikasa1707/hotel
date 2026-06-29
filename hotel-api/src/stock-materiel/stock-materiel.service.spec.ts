import { Test, TestingModule } from '@nestjs/testing';
import { StockMaterielService } from './stock-materiel.service';

describe('StockMaterielService', () => {
  let service: StockMaterielService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StockMaterielService],
    }).compile();

    service = module.get<StockMaterielService>(StockMaterielService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

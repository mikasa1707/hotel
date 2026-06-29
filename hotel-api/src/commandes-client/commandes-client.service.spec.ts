import { Test, TestingModule } from '@nestjs/testing';
import { CommandesClientService } from './commandes-client.service';

describe('CommandesClientService', () => {
  let service: CommandesClientService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CommandesClientService],
    }).compile();

    service = module.get<CommandesClientService>(CommandesClientService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

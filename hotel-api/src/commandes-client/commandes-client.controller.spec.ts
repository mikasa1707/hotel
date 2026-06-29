import { Test, TestingModule } from '@nestjs/testing';
import { CommandesClientController } from './commandes-client.controller';

describe('CommandesClientController', () => {
  let controller: CommandesClientController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommandesClientController],
    }).compile();

    controller = module.get<CommandesClientController>(CommandesClientController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

import { Test, TestingModule } from '@nestjs/testing';
import { UnoController } from './uno.controller';

describe('UnoController', () => {
  let controller: UnoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UnoController],
    }).compile();

    controller = module.get<UnoController>(UnoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

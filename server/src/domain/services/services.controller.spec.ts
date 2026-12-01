import { Test, type TestingModule } from '@nestjs/testing';
import { ServicesController } from './services.controller.js';
import { FindOneServiceUseCase } from './use-cases/services.use-case.js';
import { FindAllServicesUseCase } from './use-cases/find-all.use-case.js';

describe('ServicesController', () => {
  let controller: ServicesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ServicesController],
      providers: [
        { provide: FindAllServicesUseCase, useValue: { findAll: async () => [] } },
        FindOneServiceUseCase,
      ],
    }).compile();

    controller = module.get<ServicesController>(ServicesController);
  });

  it('is defined without accessing the database', () => {
    expect(controller).toBeDefined();
  });
});

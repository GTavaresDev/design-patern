import { Module } from '@nestjs/common';
import { ServicesController } from './services.controller.js';
import { FindAllServicesUseCase } from './use-cases/find-all.use-case.js';
import { FindOneServiceUseCase } from './use-cases/services.use-case.js';
import { ServicesRepository } from '../../infra/database/services.repository.js';

@Module({
  controllers: [ServicesController],
  providers: [
    ServicesRepository,
    FindOneServiceUseCase,
    {
      provide: FindAllServicesUseCase,
      useFactory: (repository: ServicesRepository) => new FindAllServicesUseCase(repository),
      inject: [ServicesRepository],
    },
  ],
})
export class ServicesModule {}

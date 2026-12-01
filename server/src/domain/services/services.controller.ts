import { Controller, Get, Param } from '@nestjs/common';
import { FindOneServiceUseCase } from './use-cases/services.use-case.js';
import { FindAllServicesUseCase } from './use-cases/find-all.use-case.js';
import { RequirePermissions } from '../../infra/auth/access.decorator.js';

@Controller('services')
export class ServicesController {
  constructor(
    private readonly allServiceUseCase: FindAllServicesUseCase,
    private readonly oneServiceUseCase: FindOneServiceUseCase,
  ) {}

  @Get()
  @RequirePermissions('services:read')
  findAll() {
    return this.allServiceUseCase.findAll();
  }

  @Get(':id')
  @RequirePermissions('services:read')
  findOne(@Param('id') id: string) {
    return this.oneServiceUseCase.findOne(+id);
  }
}

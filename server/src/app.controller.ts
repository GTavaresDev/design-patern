import { Controller, Get } from '@nestjs/common';
import { Public } from './infra/auth/access.decorator.js';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Public()
  getStatus(): string {
    return this.appService.getStatus();
  }
}

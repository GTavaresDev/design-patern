import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ServicesModule } from './domain/services/services.module.js';
import { APP_GUARD } from '@nestjs/core';
import { AuthenticationGuard } from './infra/auth/authentication.guard.js';
import { AuthorizationGuard } from './infra/auth/authorization.guard.js';
import { TokenVerifier } from './infra/auth/token-verifier.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then add its key pair to the workspace root .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'servidor',
    }),
    ServicesModule,
  ],
  controllers: [AppController],
  providers: [AppService, TokenVerifier,
    { provide: APP_GUARD, useClass: AuthenticationGuard },
    { provide: APP_GUARD, useClass: AuthorizationGuard },
  ],
})
export class AppModule {}

export class ServiceDataAccessError extends Error {
  readonly code = 'SERVICE_LIST_FAILED';

  constructor(cause: unknown) {
    super('Não foi possível listar serviços.', { cause });
    this.name = 'ServiceDataAccessError';
  }
}

import type { ServicesReader } from '../services-reader.js';
import { FindAllServicesUseCase } from './find-all.use-case.js';

describe('FindAllServicesUseCase', () => {
  it('retorna os serviços fornecidos pelo contrato', async () => {
    const services = [{ id: 1, name: 'Corte' }];
    const findAll = vi.fn(async () => services);
    const reader: ServicesReader = { findAll };

    await expect(new FindAllServicesUseCase(reader).findAll()).resolves.toEqual(services);
    expect(findAll).toHaveBeenCalledOnce();
  });

  it('propaga uma falha da porta sem conhecer a infraestrutura', async () => {
    const failure = new Error('Falha ao listar serviços');
    const reader: ServicesReader = {
      findAll: async () => { throw failure; },
    };

    await expect(new FindAllServicesUseCase(reader).findAll()).rejects.toBe(failure);
  });
});

import { CreateTransactionUseCase } from '../../../src/application/use-cases/transaction/CreateTransactionUseCase';
import { MockTransactionRepository } from '../__mocks__/MockTransactionRepository';

describe('CreateTransactionUseCase', () => {
  let useCase: CreateTransactionUseCase;
  let repo: MockTransactionRepository;

  beforeEach(() => {
    repo = new MockTransactionRepository();
    useCase = new CreateTransactionUseCase(repo);
  });

  it('should create a transaction successfully', async () => {
    const result = await useCase.execute({
      userId: 'user-1',
      tipo: 'despesa',
      valorCentavos: 5000,
      categoriaId: 'cat-1',
      data: '2025-01-15T00:00:00.000Z',
      recorrente: false,
      descricao: 'Supermercado',
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.descricao).toBe('Supermercado');
      expect(result.value.valorCentavos).toBe(5000);
      expect(result.value.tipo).toBe('despesa');
    }
    expect(repo.getAll()).toHaveLength(1);
  });

  it('should fail with invalid tipo', async () => {
    const result = await useCase.execute({
      userId: 'user-1',
      tipo: 'invalid',
      valorCentavos: 5000,
      categoriaId: 'cat-1',
      data: '2025-01-15T00:00:00.000Z',
      recorrente: false,
      descricao: 'Test',
    });

    expect(result.ok).toBe(false);
  });

  it('should fail with zero value', async () => {
    const result = await useCase.execute({
      userId: 'user-1',
      tipo: 'despesa',
      valorCentavos: 0,
      categoriaId: 'cat-1',
      data: '2025-01-15T00:00:00.000Z',
      recorrente: false,
      descricao: 'Test',
    });

    expect(result.ok).toBe(false);
  });
});

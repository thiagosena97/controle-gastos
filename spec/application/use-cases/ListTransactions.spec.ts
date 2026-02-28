import { ListTransactionsUseCase } from '../../../src/application/use-cases/transaction/ListTransactionsUseCase';
import { MockTransactionRepository } from '../__mocks__/MockTransactionRepository';
import { fixtures } from '../../domain/__fixtures__';

describe('ListTransactionsUseCase', () => {
  let useCase: ListTransactionsUseCase;
  let repo: MockTransactionRepository;

  beforeEach(() => {
    repo = new MockTransactionRepository();
    useCase = new ListTransactionsUseCase(repo);
  });

  it('should list all transactions for user', async () => {
    repo.seed([fixtures.transaction(), fixtures.receita()]);

    const result = await useCase.execute({ userId: 'user-1' });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toHaveLength(2);
  });

  it('should filter by month', async () => {
    repo.seed([
      fixtures.transaction({ data: new Date(2025, 0, 15) }),
      fixtures.transaction({ id: 'tx-3', data: new Date(2025, 1, 15) }),
    ]);

    const result = await useCase.execute({ userId: 'user-1', mes: 1, ano: 2025 });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toHaveLength(1);
  });

  it('should return empty list for user with no transactions', async () => {
    const result = await useCase.execute({ userId: 'user-999' });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toHaveLength(0);
  });
});

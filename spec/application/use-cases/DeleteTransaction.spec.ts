import { DeleteTransactionUseCase } from '../../../src/application/use-cases/transaction/DeleteTransactionUseCase';
import { MockTransactionRepository } from '../__mocks__/MockTransactionRepository';
import { fixtures } from '../../domain/__fixtures__';

describe('DeleteTransactionUseCase', () => {
  let useCase: DeleteTransactionUseCase;
  let repo: MockTransactionRepository;

  beforeEach(() => {
    repo = new MockTransactionRepository();
    useCase = new DeleteTransactionUseCase(repo);
  });

  it('should delete existing transaction', async () => {
    repo.seed([fixtures.transaction()]);
    const result = await useCase.execute('tx-1');
    expect(result.ok).toBe(true);
    expect(repo.getAll()).toHaveLength(0);
  });

  it('should fail when transaction not found', async () => {
    const result = await useCase.execute('nonexistent');
    expect(result.ok).toBe(false);
  });
});

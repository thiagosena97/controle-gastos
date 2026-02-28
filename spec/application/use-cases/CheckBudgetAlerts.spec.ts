import { CheckBudgetAlertsUseCase } from '../../../src/application/use-cases/budget/CheckBudgetAlertsUseCase';
import { MockBudgetRepository } from '../__mocks__/MockBudgetRepository';
import { MockTransactionRepository } from '../__mocks__/MockTransactionRepository';
import { fixtures } from '../../domain/__fixtures__';
import { Money } from '../../../src/domain/value-objects/Money';
import { TransactionType } from '../../../src/domain/value-objects/TransactionType';

describe('CheckBudgetAlertsUseCase', () => {
  let useCase: CheckBudgetAlertsUseCase;
  let budgetRepo: MockBudgetRepository;
  let txRepo: MockTransactionRepository;

  beforeEach(() => {
    budgetRepo = new MockBudgetRepository();
    txRepo = new MockTransactionRepository();
    useCase = new CheckBudgetAlertsUseCase(budgetRepo, txRepo);
  });

  it('should return OK status when under budget', async () => {
    budgetRepo.seed([fixtures.budget()]);
    txRepo.seed([fixtures.transaction({ data: new Date(2025, 0, 15) })]); // R$100 of R$1000

    const result = await useCase.execute('user-1', 1, 2025);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value).toHaveLength(1);
      expect(result.value[0].status).toBe('ok');
      expect(result.value[0].porcentagemUso).toBe(10);
    }
  });

  it('should return WARNING when spending exceeds 80%', async () => {
    budgetRepo.seed([fixtures.budget()]);
    const spent = Money.create(85000);
    if (spent.ok) {
      txRepo.seed([
        fixtures.transaction({
          data: new Date(2025, 0, 15),
          valor: spent.value,
          tipo: TransactionType.DESPESA,
        }),
      ]);
    }

    const result = await useCase.execute('user-1', 1, 2025);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value[0].status).toBe('warning');
    }
  });

  it('should return empty for user with no budgets', async () => {
    const result = await useCase.execute('user-1', 1, 2025);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toHaveLength(0);
  });
});

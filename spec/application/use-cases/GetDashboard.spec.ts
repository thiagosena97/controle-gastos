import { GetDashboardUseCase } from '../../../src/application/use-cases/dashboard/GetDashboardUseCase';
import { MockTransactionRepository } from '../__mocks__/MockTransactionRepository';
import { MockCategoryRepository } from '../__mocks__/MockCategoryRepository';
import { fixtures } from '../../domain/__fixtures__';

describe('GetDashboardUseCase', () => {
  let useCase: GetDashboardUseCase;
  let txRepo: MockTransactionRepository;
  let catRepo: MockCategoryRepository;

  beforeEach(() => {
    txRepo = new MockTransactionRepository();
    catRepo = new MockCategoryRepository();
    useCase = new GetDashboardUseCase(txRepo, catRepo);
  });

  it('should return dashboard data', async () => {
    txRepo.seed([
      fixtures.transaction({ data: new Date(2025, 0, 15) }),
      fixtures.receita({ data: new Date(2025, 0, 5) }),
    ]);
    catRepo.seed([fixtures.category()]);

    const result = await useCase.execute('user-1', 1, 2025);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.totalReceitasCentavos).toBe(100000);
      expect(result.value.totalDespesasCentavos).toBe(10000);
      expect(result.value.saldoCentavos).toBe(90000);
      expect(result.value.historicoMensal).toHaveLength(6);
    }
  });

  it('should return zeros for empty month', async () => {
    const result = await useCase.execute('user-1', 1, 2025);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.totalReceitasCentavos).toBe(0);
      expect(result.value.totalDespesasCentavos).toBe(0);
    }
  });
});

import { BudgetAlertService } from '../../../src/domain/services/BudgetAlertService';
import { Money } from '../../../src/domain/value-objects/Money';
import { BudgetStatus } from '../../../src/domain/entities/Budget';
import { fixtures } from '../__fixtures__';

describe('BudgetAlertService', () => {
  const service = new BudgetAlertService();

  it('should return alerts for budgets at warning or exceeded', () => {
    const budgets = [fixtures.budget()];
    const spent = new Map([['cat-1', fixtures.money.hundred()]]); // R$100 of R$1000 = 10%

    // Under 80%, no alerts
    const alerts = service.checkAlerts(budgets, spent);
    expect(alerts).toHaveLength(0);
  });

  it('should alert when spending exceeds 80%', () => {
    const budgets = [fixtures.budget()];
    const eighty = Money.create(85000);
    if (eighty.ok) {
      const spent = new Map([['cat-1', eighty.value]]);
      const alerts = service.checkAlerts(budgets, spent);
      expect(alerts).toHaveLength(1);
      expect(alerts[0].status).toBe(BudgetStatus.WARNING);
    }
  });

  it('should return all statuses', () => {
    const budgets = [fixtures.budget()];
    const spent = new Map([['cat-1', fixtures.money.fifty()]]);
    const statuses = service.getAllStatuses(budgets, spent);
    expect(statuses).toHaveLength(1);
    expect(statuses[0].status).toBe(BudgetStatus.OK);
  });
});

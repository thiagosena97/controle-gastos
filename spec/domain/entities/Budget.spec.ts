import { Money } from '../../../src/domain/value-objects/Money';
import { BudgetStatus } from '../../../src/domain/entities/Budget';
import { fixtures } from '../__fixtures__';

describe('Budget', () => {
  it('should create a valid budget', () => {
    const budget = fixtures.budget();
    expect(budget.categoriaId).toBe('cat-1');
    expect(budget.limite.value).toBe(100000);
  });

  it('should reject zero limite', () => {
    expect(() => fixtures.budget({ limite: fixtures.money.zero() })).toThrow();
  });

  it('should return OK when spending is below 80%', () => {
    const budget = fixtures.budget();
    const spent = Money.create(50000); // R$500 of R$1000 = 50%
    if (spent.ok) {
      expect(budget.checkSpending(spent.value)).toBe(BudgetStatus.OK);
    }
  });

  it('should return WARNING when spending is 80-99%', () => {
    const budget = fixtures.budget();
    const spent = Money.create(85000); // R$850 of R$1000 = 85%
    if (spent.ok) {
      expect(budget.checkSpending(spent.value)).toBe(BudgetStatus.WARNING);
    }
  });

  it('should return EXCEEDED when spending is >= 100%', () => {
    const budget = fixtures.budget();
    const spent = Money.create(100000); // R$1000 of R$1000 = 100%
    if (spent.ok) {
      expect(budget.checkSpending(spent.value)).toBe(BudgetStatus.EXCEEDED);
    }
  });

  it('should calculate usage percentage', () => {
    const budget = fixtures.budget();
    const spent = Money.create(50000);
    if (spent.ok) {
      expect(budget.getUsagePercentage(spent.value)).toBe(50);
    }
  });

  it('should calculate remaining amount', () => {
    const budget = fixtures.budget();
    const spent = Money.create(30000);
    if (spent.ok) {
      const remaining = budget.getRemainingAmount(spent.value);
      expect(remaining.value).toBe(70000);
    }
  });
});

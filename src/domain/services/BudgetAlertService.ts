import { Money } from '../value-objects/Money';
import { Budget, BudgetStatus } from '../entities/Budget';

export interface BudgetAlert {
  budget: Budget;
  spent: Money;
  status: BudgetStatus;
  usagePercentage: number;
  remaining: Money;
}

export class BudgetAlertService {
  checkAlerts(budgets: Budget[], spentByCategory: Map<string, Money>): BudgetAlert[] {
    const alerts: BudgetAlert[] = [];

    for (const budget of budgets) {
      const spent = spentByCategory.get(budget.categoriaId) || Money.zero();
      const status = budget.checkSpending(spent);

      if (status !== BudgetStatus.OK) {
        alerts.push({
          budget,
          spent,
          status,
          usagePercentage: budget.getUsagePercentage(spent),
          remaining: budget.getRemainingAmount(spent),
        });
      }
    }

    return alerts.sort((a, b) => b.usagePercentage - a.usagePercentage);
  }

  getAllStatuses(budgets: Budget[], spentByCategory: Map<string, Money>): BudgetAlert[] {
    return budgets.map((budget) => {
      const spent = spentByCategory.get(budget.categoriaId) || Money.zero();
      return {
        budget,
        spent,
        status: budget.checkSpending(spent),
        usagePercentage: budget.getUsagePercentage(spent),
        remaining: budget.getRemainingAmount(spent),
      };
    });
  }
}

import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { ICheckBudgetAlertsUseCase } from '../../ports/in/ICheckBudgetAlertsUseCase';
import { IBudgetRepository } from '../../ports/out/IBudgetRepository';
import { ITransactionRepository } from '../../ports/out/ITransactionRepository';
import { BudgetAlertDTO } from '../../dto';
import { BudgetMapper } from '../../mappers/BudgetMapper';
import { BudgetAlertService } from '../../../domain/services/BudgetAlertService';
import { TransactionAggregationService } from '../../../domain/services/TransactionAggregationService';
import { MonthYear } from '../../../domain/value-objects/MonthYear';
import { Money } from '../../../domain/value-objects/Money';

class CheckBudgetAlertsError extends DomainError {
  constructor(reason: string) { super(`Erro ao verificar alertas: ${reason}`); }
}

export class CheckBudgetAlertsUseCase implements ICheckBudgetAlertsUseCase {
  private alertService = new BudgetAlertService();
  private aggregationService = new TransactionAggregationService();

  constructor(
    private readonly budgetRepository: IBudgetRepository,
    private readonly transactionRepository: ITransactionRepository,
  ) {}

  async execute(userId: string, mes: number, ano: number): Promise<Result<BudgetAlertDTO[], DomainError>> {
    try {
      const mesAnoResult = MonthYear.create(mes, ano);
      if (!mesAnoResult.ok) return failure(new CheckBudgetAlertsError('Mês/ano inválido'));

      const budgets = await this.budgetRepository.findByUserId(userId, mesAnoResult.value);
      const transactions = await this.transactionRepository.findByUserId(userId, mesAnoResult.value);
      const despesas = transactions.filter((t) => t.isDespesa());

      const categoryTotals = this.aggregationService.totalByCategory(despesas);
      const spentByCategory = new Map<string, Money>();
      for (const ct of categoryTotals) {
        spentByCategory.set(ct.categoriaId, ct.total);
      }

      const alerts = this.alertService.getAllStatuses(budgets, spentByCategory);
      return success(BudgetMapper.alertsToDTOList(alerts));
    } catch (error) {
      return failure(new CheckBudgetAlertsError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

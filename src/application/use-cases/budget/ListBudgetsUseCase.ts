import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { IListBudgetsUseCase } from '../../ports/in/IListBudgetsUseCase';
import { IBudgetRepository } from '../../ports/out/IBudgetRepository';
import { ListBudgetsFilterDTO, BudgetDTO } from '../../dto';
import { BudgetMapper } from '../../mappers/BudgetMapper';
import { MonthYear } from '../../../domain/value-objects/MonthYear';

class ListBudgetsError extends DomainError {
  constructor(reason: string) { super(`Erro ao listar orçamentos: ${reason}`); }
}

export class ListBudgetsUseCase implements IListBudgetsUseCase {
  constructor(private readonly repository: IBudgetRepository) {}

  async execute(filter: ListBudgetsFilterDTO): Promise<Result<BudgetDTO[], DomainError>> {
    try {
      let mesAno: MonthYear | undefined;
      if (filter.mes && filter.ano) {
        const result = MonthYear.create(filter.mes, filter.ano);
        if (result.ok) mesAno = result.value;
      }
      const budgets = await this.repository.findByUserId(filter.userId, mesAno);
      return success(BudgetMapper.toDTOList(budgets));
    } catch (error) {
      return failure(new ListBudgetsError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { ListBudgetsFilterDTO, BudgetDTO } from '../../dto';

export interface IListBudgetsUseCase {
  execute(filter: ListBudgetsFilterDTO): Promise<Result<BudgetDTO[], DomainError>>;
}

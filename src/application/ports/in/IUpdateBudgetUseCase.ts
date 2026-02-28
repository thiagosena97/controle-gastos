import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { UpdateBudgetDTO, BudgetDTO } from '../../dto';

export interface IUpdateBudgetUseCase {
  execute(dto: UpdateBudgetDTO): Promise<Result<BudgetDTO, DomainError>>;
}

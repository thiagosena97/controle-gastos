import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { CreateBudgetDTO, BudgetDTO } from '../../dto';

export interface ICreateBudgetUseCase {
  execute(dto: CreateBudgetDTO): Promise<Result<BudgetDTO, DomainError>>;
}

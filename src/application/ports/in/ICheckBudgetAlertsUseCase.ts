import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { BudgetAlertDTO } from '../../dto';

export interface ICheckBudgetAlertsUseCase {
  execute(userId: string, mes: number, ano: number): Promise<Result<BudgetAlertDTO[], DomainError>>;
}

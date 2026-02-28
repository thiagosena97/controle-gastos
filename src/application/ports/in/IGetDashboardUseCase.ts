import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { DashboardDTO } from '../../dto';

export interface IGetDashboardUseCase {
  execute(userId: string, mes: number, ano: number): Promise<Result<DashboardDTO, DomainError>>;
}

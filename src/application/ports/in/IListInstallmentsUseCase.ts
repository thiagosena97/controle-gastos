import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { InstallmentDTO } from '../../dto';

export interface IListInstallmentsUseCase {
  execute(userId: string): Promise<Result<InstallmentDTO[], DomainError>>;
}

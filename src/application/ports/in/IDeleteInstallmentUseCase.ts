import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';

export interface IDeleteInstallmentUseCase {
  execute(id: string): Promise<Result<void, DomainError>>;
}

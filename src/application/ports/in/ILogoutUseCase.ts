import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';

export interface ILogoutUseCase {
  execute(): Promise<Result<void, DomainError>>;
}

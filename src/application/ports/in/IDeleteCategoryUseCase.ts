import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';

export interface IDeleteCategoryUseCase {
  execute(id: string): Promise<Result<void, DomainError>>;
}

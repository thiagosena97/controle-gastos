import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { CategoryDTO } from '../../dto';

export interface IListCategoriesUseCase {
  execute(userId: string): Promise<Result<CategoryDTO[], DomainError>>;
}

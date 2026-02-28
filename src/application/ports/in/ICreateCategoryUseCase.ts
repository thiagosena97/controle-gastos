import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { CreateCategoryDTO, CategoryDTO } from '../../dto';

export interface ICreateCategoryUseCase {
  execute(dto: CreateCategoryDTO): Promise<Result<CategoryDTO, DomainError>>;
}

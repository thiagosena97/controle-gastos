import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { UpdateCategoryDTO, CategoryDTO } from '../../dto';

export interface IUpdateCategoryUseCase {
  execute(dto: UpdateCategoryDTO): Promise<Result<CategoryDTO, DomainError>>;
}

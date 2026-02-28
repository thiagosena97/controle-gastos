import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { IListCategoriesUseCase } from '../../ports/in/IListCategoriesUseCase';
import { ICategoryRepository } from '../../ports/out/ICategoryRepository';
import { CategoryDTO } from '../../dto';
import { CategoryMapper } from '../../mappers/CategoryMapper';

class ListCategoriesError extends DomainError {
  constructor(reason: string) {
    super(`Erro ao listar categorias: ${reason}`);
  }
}

export class ListCategoriesUseCase implements IListCategoriesUseCase {
  constructor(private readonly repository: ICategoryRepository) {}

  async execute(userId: string): Promise<Result<CategoryDTO[], DomainError>> {
    try {
      const categories = await this.repository.findByUserId(userId);
      return success(CategoryMapper.toDTOList(categories));
    } catch (error) {
      return failure(new ListCategoriesError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

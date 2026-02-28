import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { ICreateCategoryUseCase } from '../../ports/in/ICreateCategoryUseCase';
import { ICategoryRepository } from '../../ports/out/ICategoryRepository';
import { CreateCategoryDTO, CategoryDTO } from '../../dto';
import { CategoryMapper } from '../../mappers/CategoryMapper';

class CreateCategoryError extends DomainError {
  constructor(reason: string) {
    super(`Erro ao criar categoria: ${reason}`);
  }
}

export class CreateCategoryUseCase implements ICreateCategoryUseCase {
  constructor(private readonly repository: ICategoryRepository) {}

  async execute(dto: CreateCategoryDTO): Promise<Result<CategoryDTO, DomainError>> {
    try {
      const id = crypto.randomUUID ? crypto.randomUUID() : `cat-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const category = CategoryMapper.toDomain(dto, id);
      if (!category) {
        return failure(new CreateCategoryError('Dados inválidos'));
      }
      await this.repository.save(category);
      return success(CategoryMapper.toDTO(category));
    } catch (error) {
      return failure(new CreateCategoryError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

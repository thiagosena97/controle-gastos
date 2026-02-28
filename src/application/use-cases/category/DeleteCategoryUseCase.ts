import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { IDeleteCategoryUseCase } from '../../ports/in/IDeleteCategoryUseCase';
import { ICategoryRepository } from '../../ports/out/ICategoryRepository';

class DeleteCategoryError extends DomainError {
  constructor(reason: string) {
    super(`Erro ao excluir categoria: ${reason}`);
  }
}

export class DeleteCategoryUseCase implements IDeleteCategoryUseCase {
  constructor(private readonly repository: ICategoryRepository) {}

  async execute(id: string): Promise<Result<void, DomainError>> {
    try {
      const existing = await this.repository.findById(id);
      if (!existing) {
        return failure(new DeleteCategoryError('Categoria não encontrada'));
      }
      await this.repository.delete(id);
      return success(undefined);
    } catch (error) {
      return failure(new DeleteCategoryError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { IUpdateCategoryUseCase } from '../../ports/in/IUpdateCategoryUseCase';
import { ICategoryRepository } from '../../ports/out/ICategoryRepository';
import { UpdateCategoryDTO, CategoryDTO } from '../../dto';
import { CategoryMapper } from '../../mappers/CategoryMapper';
import { Category } from '../../../domain/entities/Category';
import { Color } from '../../../domain/value-objects/Color';

class UpdateCategoryError extends DomainError {
  constructor(reason: string) {
    super(`Erro ao atualizar categoria: ${reason}`);
  }
}

export class UpdateCategoryUseCase implements IUpdateCategoryUseCase {
  constructor(private readonly repository: ICategoryRepository) {}

  async execute(dto: UpdateCategoryDTO): Promise<Result<CategoryDTO, DomainError>> {
    try {
      const existing = await this.repository.findById(dto.id);
      if (!existing) {
        return failure(new UpdateCategoryError('Categoria não encontrada'));
      }

      let updated = existing;
      if (dto.nome !== undefined) updated = updated.withNome(dto.nome);
      if (dto.cor !== undefined) {
        const colorResult = Color.create(dto.cor);
        if (!colorResult.ok) return failure(new UpdateCategoryError('Cor inválida'));
        updated = updated.withCor(colorResult.value);
      }
      if (dto.essencial !== undefined) updated = updated.withEssencial(dto.essencial);

      await this.repository.update(updated);
      return success(CategoryMapper.toDTO(updated));
    } catch (error) {
      return failure(new UpdateCategoryError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

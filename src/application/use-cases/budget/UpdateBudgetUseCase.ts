import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { IUpdateBudgetUseCase } from '../../ports/in/IUpdateBudgetUseCase';
import { IBudgetRepository } from '../../ports/out/IBudgetRepository';
import { UpdateBudgetDTO, BudgetDTO } from '../../dto';
import { BudgetMapper } from '../../mappers/BudgetMapper';
import { Money } from '../../../domain/value-objects/Money';

class UpdateBudgetError extends DomainError {
  constructor(reason: string) { super(`Erro ao atualizar orçamento: ${reason}`); }
}

export class UpdateBudgetUseCase implements IUpdateBudgetUseCase {
  constructor(private readonly repository: IBudgetRepository) {}

  async execute(dto: UpdateBudgetDTO): Promise<Result<BudgetDTO, DomainError>> {
    try {
      const existing = await this.repository.findById(dto.id);
      if (!existing) return failure(new UpdateBudgetError('Orçamento não encontrado'));

      let updated = existing;
      if (dto.limiteCentavos !== undefined) {
        const money = Money.create(dto.limiteCentavos);
        if (!money.ok) return failure(new UpdateBudgetError('Limite inválido'));
        updated = updated.withLimite(money.value);
      }

      await this.repository.update(updated);
      return success(BudgetMapper.toDTO(updated));
    } catch (error) {
      return failure(new UpdateBudgetError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { ICreateBudgetUseCase } from '../../ports/in/ICreateBudgetUseCase';
import { IBudgetRepository } from '../../ports/out/IBudgetRepository';
import { CreateBudgetDTO, BudgetDTO } from '../../dto';
import { BudgetMapper } from '../../mappers/BudgetMapper';

class CreateBudgetError extends DomainError {
  constructor(reason: string) { super(`Erro ao criar orçamento: ${reason}`); }
}

export class CreateBudgetUseCase implements ICreateBudgetUseCase {
  constructor(private readonly repository: IBudgetRepository) {}

  async execute(dto: CreateBudgetDTO): Promise<Result<BudgetDTO, DomainError>> {
    try {
      const id = `budget-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const budget = BudgetMapper.toDomain(dto, id);
      if (!budget) return failure(new CreateBudgetError('Dados inválidos'));
      await this.repository.save(budget);
      return success(BudgetMapper.toDTO(budget));
    } catch (error) {
      return failure(new CreateBudgetError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

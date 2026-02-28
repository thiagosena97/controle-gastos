import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { IDeleteTransactionUseCase } from '../../ports/in/IDeleteTransactionUseCase';
import { ITransactionRepository } from '../../ports/out/ITransactionRepository';

class DeleteTransactionError extends DomainError {
  constructor(reason: string) {
    super(`Erro ao excluir transação: ${reason}`);
  }
}

export class DeleteTransactionUseCase implements IDeleteTransactionUseCase {
  constructor(private readonly repository: ITransactionRepository) {}

  async execute(id: string): Promise<Result<void, DomainError>> {
    try {
      const existing = await this.repository.findById(id);
      if (!existing) {
        return failure(new DeleteTransactionError('Transação não encontrada'));
      }
      await this.repository.delete(id);
      return success(undefined);
    } catch (error) {
      return failure(new DeleteTransactionError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

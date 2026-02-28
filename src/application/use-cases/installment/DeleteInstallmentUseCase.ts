import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { IDeleteInstallmentUseCase } from '../../ports/in/IDeleteInstallmentUseCase';
import { IInstallmentRepository } from '../../ports/out/IInstallmentRepository';

class DeleteInstallmentError extends DomainError {
  constructor(reason: string) { super(`Erro ao excluir parcelamento: ${reason}`); }
}

export class DeleteInstallmentUseCase implements IDeleteInstallmentUseCase {
  constructor(private readonly repository: IInstallmentRepository) {}

  async execute(id: string): Promise<Result<void, DomainError>> {
    try {
      const existing = await this.repository.findById(id);
      if (!existing) return failure(new DeleteInstallmentError('Parcelamento não encontrado'));
      await this.repository.delete(id);
      return success(undefined);
    } catch (error) {
      return failure(new DeleteInstallmentError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

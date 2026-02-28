import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { IListInstallmentsUseCase } from '../../ports/in/IListInstallmentsUseCase';
import { IInstallmentRepository } from '../../ports/out/IInstallmentRepository';
import { InstallmentDTO } from '../../dto';
import { InstallmentMapper } from '../../mappers/InstallmentMapper';

class ListInstallmentsError extends DomainError {
  constructor(reason: string) { super(`Erro ao listar parcelamentos: ${reason}`); }
}

export class ListInstallmentsUseCase implements IListInstallmentsUseCase {
  constructor(private readonly repository: IInstallmentRepository) {}

  async execute(userId: string): Promise<Result<InstallmentDTO[], DomainError>> {
    try {
      const installments = await this.repository.findByUserId(userId);
      return success(InstallmentMapper.toDTOList(installments));
    } catch (error) {
      return failure(new ListInstallmentsError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { ICreateInstallmentUseCase } from '../../ports/in/ICreateInstallmentUseCase';
import { IInstallmentRepository } from '../../ports/out/IInstallmentRepository';
import { CreateInstallmentDTO, InstallmentDTO } from '../../dto';
import { InstallmentMapper } from '../../mappers/InstallmentMapper';

class CreateInstallmentError extends DomainError {
  constructor(reason: string) { super(`Erro ao criar parcelamento: ${reason}`); }
}

export class CreateInstallmentUseCase implements ICreateInstallmentUseCase {
  constructor(private readonly repository: IInstallmentRepository) {}

  async execute(dto: CreateInstallmentDTO): Promise<Result<InstallmentDTO, DomainError>> {
    try {
      const id = `inst-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const installment = InstallmentMapper.toDomain(dto, id);
      if (!installment) return failure(new CreateInstallmentError('Dados inválidos'));
      await this.repository.save(installment);
      return success(InstallmentMapper.toDTO(installment));
    } catch (error) {
      return failure(new CreateInstallmentError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

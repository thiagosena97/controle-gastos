import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { CreateInstallmentDTO, InstallmentDTO } from '../../dto';

export interface ICreateInstallmentUseCase {
  execute(dto: CreateInstallmentDTO): Promise<Result<InstallmentDTO, DomainError>>;
}

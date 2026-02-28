import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { CreateInstallmentDTO, SimulationResultDTO } from '../../dto';

export interface ISimulateInstallmentUseCase {
  execute(dto: CreateInstallmentDTO): Promise<Result<SimulationResultDTO, DomainError>>;
}

import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { SimulationResultDTO } from '../../dto';

export interface IGetAmortizationTableUseCase {
  execute(installmentId: string): Promise<Result<SimulationResultDTO, DomainError>>;
}

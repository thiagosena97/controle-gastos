import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { ISimulateInstallmentUseCase } from '../../ports/in/ISimulateInstallmentUseCase';
import { CreateInstallmentDTO, SimulationResultDTO } from '../../dto';
import { InstallmentMapper } from '../../mappers/InstallmentMapper';
import { AmortizationService } from '../../../domain/services/AmortizationService';

class SimulateInstallmentError extends DomainError {
  constructor(reason: string) { super(`Erro ao simular parcelamento: ${reason}`); }
}

export class SimulateInstallmentUseCase implements ISimulateInstallmentUseCase {
  private amortizationService = new AmortizationService();

  async execute(dto: CreateInstallmentDTO): Promise<Result<SimulationResultDTO, DomainError>> {
    try {
      const installment = InstallmentMapper.toDomain(dto, 'simulation');
      if (!installment) return failure(new SimulateInstallmentError('Dados inválidos'));

      const parcelas = this.amortizationService.generateTable(installment);
      const totalPaid = this.amortizationService.getTotalPaid(parcelas);
      const totalInterest = this.amortizationService.getTotalInterest(parcelas);

      return success(InstallmentMapper.toSimulationResult(parcelas, totalPaid, totalInterest));
    } catch (error) {
      return failure(new SimulateInstallmentError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

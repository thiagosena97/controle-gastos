import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { IGetAmortizationTableUseCase } from '../../ports/in/IGetAmortizationTableUseCase';
import { IInstallmentRepository } from '../../ports/out/IInstallmentRepository';
import { SimulationResultDTO } from '../../dto';
import { InstallmentMapper } from '../../mappers/InstallmentMapper';
import { AmortizationService } from '../../../domain/services/AmortizationService';

class GetAmortizationTableError extends DomainError {
  constructor(reason: string) { super(`Erro ao gerar tabela de amortização: ${reason}`); }
}

export class GetAmortizationTableUseCase implements IGetAmortizationTableUseCase {
  private amortizationService = new AmortizationService();

  constructor(private readonly repository: IInstallmentRepository) {}

  async execute(installmentId: string): Promise<Result<SimulationResultDTO, DomainError>> {
    try {
      const installment = await this.repository.findById(installmentId);
      if (!installment) return failure(new GetAmortizationTableError('Parcelamento não encontrado'));

      const parcelas = this.amortizationService.generateTable(installment);
      const totalPaid = this.amortizationService.getTotalPaid(parcelas);
      const totalInterest = this.amortizationService.getTotalInterest(parcelas);

      return success(InstallmentMapper.toSimulationResult(parcelas, totalPaid, totalInterest));
    } catch (error) {
      return failure(new GetAmortizationTableError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

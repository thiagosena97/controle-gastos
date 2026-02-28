import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { IGetForecastUseCase } from '../../ports/in/IGetForecastUseCase';
import { ITransactionRepository } from '../../ports/out/ITransactionRepository';
import { ForecastDTO } from '../../dto';
import { ForecastingService } from '../../../domain/services/ForecastingService';
import { TransactionAggregationService } from '../../../domain/services/TransactionAggregationService';
import { MonthYear } from '../../../domain/value-objects/MonthYear';

class GetForecastError extends DomainError {
  constructor(reason: string) { super(`Erro ao gerar previsão: ${reason}`); }
}

export class GetForecastUseCase implements IGetForecastUseCase {
  private forecastingService = new ForecastingService();
  private aggregationService = new TransactionAggregationService();

  constructor(private readonly transactionRepository: ITransactionRepository) {}

  async execute(userId: string): Promise<Result<ForecastDTO, DomainError>> {
    try {
      const allTransactions = await this.transactionRepository.findByUserId(userId);
      const currentMonth = MonthYear.current();

      // Get last 6 months
      const months: MonthYear[] = [];
      let m = currentMonth;
      for (let i = 0; i < 6; i++) {
        months.unshift(m);
        m = m.previous();
      }

      const monthlyTotals = this.aggregationService.monthlyTotals(allTransactions, months);
      const despesaValues = monthlyTotals.map((t) => t.despesas.value);

      const forecast = this.forecastingService.generateForecast(months, despesaValues, 3);

      return success({
        pontos: forecast.map((p) => ({
          mes: p.mesAno.month,
          ano: p.mesAno.year,
          valorCentavos: p.valorProjetado.value,
          tipo: p.tipo,
        })),
      });
    } catch (error) {
      return failure(new GetForecastError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

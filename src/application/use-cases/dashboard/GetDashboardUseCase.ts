import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { IGetDashboardUseCase } from '../../ports/in/IGetDashboardUseCase';
import { ITransactionRepository } from '../../ports/out/ITransactionRepository';
import { ICategoryRepository } from '../../ports/out/ICategoryRepository';
import { DashboardDTO } from '../../dto';
import { TransactionAggregationService } from '../../../domain/services/TransactionAggregationService';
import { MonthYear } from '../../../domain/value-objects/MonthYear';

class GetDashboardError extends DomainError {
  constructor(reason: string) { super(`Erro ao carregar dashboard: ${reason}`); }
}

export class GetDashboardUseCase implements IGetDashboardUseCase {
  private aggregationService = new TransactionAggregationService();

  constructor(
    private readonly transactionRepository: ITransactionRepository,
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  async execute(userId: string, mes: number, ano: number): Promise<Result<DashboardDTO, DomainError>> {
    try {
      const mesAnoResult = MonthYear.create(mes, ano);
      if (!mesAnoResult.ok) return failure(new GetDashboardError('Mês/ano inválido'));

      const currentMonth = mesAnoResult.value;
      const allTransactions = await this.transactionRepository.findByUserId(userId);
      const monthTransactions = this.aggregationService.filterByMonth(allTransactions, currentMonth);

      const receitas = this.aggregationService.totalReceitas(monthTransactions);
      const despesas = this.aggregationService.totalDespesas(monthTransactions);
      const saldo = this.aggregationService.saldo(monthTransactions);
      const gastosPorCategoria = this.aggregationService.totalByCategory(
        monthTransactions.filter((t) => t.isDespesa()),
      );

      // Last 6 months
      const months: MonthYear[] = [];
      let m = currentMonth;
      for (let i = 0; i < 6; i++) {
        months.unshift(m);
        m = m.previous();
      }
      const historicoMensal = this.aggregationService.monthlyTotals(allTransactions, months);

      // Essenciais vs superfluos
      const categories = await this.categoryRepository.findByUserId(userId);
      const essencialIds = new Set(categories.filter((c) => c.isEssencial()).map((c) => c.id));
      const totalEssenciais = this.aggregationService.totalEssenciais(monthTransactions, essencialIds);
      const totalSuperfluos = this.aggregationService.totalSuperfluos(monthTransactions, essencialIds);

      return success({
        totalReceitasCentavos: receitas.value,
        totalDespesasCentavos: despesas.value,
        saldoCentavos: saldo.value,
        gastosPorCategoria: gastosPorCategoria.map((g) => ({
          categoriaId: g.categoriaId,
          totalCentavos: g.total.value,
          count: g.count,
        })),
        historicoMensal: historicoMensal.map((h) => ({
          mes: h.mesAno.month,
          ano: h.mesAno.year,
          receitasCentavos: h.receitas.value,
          despesasCentavos: h.despesas.value,
        })),
        totalEssenciaisCentavos: totalEssenciais.value,
        totalSuperfluosCentavos: totalSuperfluos.value,
      });
    } catch (error) {
      return failure(new GetDashboardError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

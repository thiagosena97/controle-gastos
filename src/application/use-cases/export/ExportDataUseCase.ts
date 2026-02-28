import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { IExportDataUseCase } from '../../ports/in/IExportDataUseCase';
import { ITransactionRepository } from '../../ports/out/ITransactionRepository';
import { ICategoryRepository } from '../../ports/out/ICategoryRepository';
import { IInstallmentRepository } from '../../ports/out/IInstallmentRepository';
import { IBudgetRepository } from '../../ports/out/IBudgetRepository';
import { ICsvExporter } from '../../ports/out/ICsvExporter';
import { IJsonBackupService } from '../../ports/out/IJsonBackupService';
import { ExportRequestDTO, ExportResultDTO } from '../../dto';
import { TransactionMapper } from '../../mappers/TransactionMapper';
import { CategoryMapper } from '../../mappers/CategoryMapper';
import { InstallmentMapper } from '../../mappers/InstallmentMapper';
import { BudgetMapper } from '../../mappers/BudgetMapper';

class ExportDataError extends DomainError {
  constructor(reason: string) { super(`Erro ao exportar dados: ${reason}`); }
}

export class ExportDataUseCase implements IExportDataUseCase {
  constructor(
    private readonly transactionRepository: ITransactionRepository,
    private readonly categoryRepository: ICategoryRepository,
    private readonly installmentRepository: IInstallmentRepository,
    private readonly budgetRepository: IBudgetRepository,
    private readonly csvExporter: ICsvExporter,
    private readonly jsonBackupService: IJsonBackupService,
  ) {}

  async execute(dto: ExportRequestDTO): Promise<Result<ExportResultDTO, DomainError>> {
    try {
      const transactions = await this.transactionRepository.findByUserId(dto.userId);
      const categories = await this.categoryRepository.findByUserId(dto.userId);

      if (dto.format === 'csv') {
        const rows = transactions.map((t) => {
          const mapped = TransactionMapper.toDTO(t);
          return {
            tipo: mapped.tipo,
            valor: mapped.valorCentavos / 100,
            categoriaId: mapped.categoriaId,
            data: mapped.data,
            descricao: mapped.descricao,
            recorrente: mapped.recorrente,
          };
        });
        const filePath = await this.csvExporter.export(rows, 'transacoes');
        return success({ filePath, format: 'csv', recordCount: rows.length });
      }

      if (dto.format === 'json') {
        const installments = await this.installmentRepository.findByUserId(dto.userId);
        const budgets = await this.budgetRepository.findByUserId(dto.userId);
        const filePath = await this.jsonBackupService.exportBackup({
          transactions: TransactionMapper.toDTOList(transactions),
          categories: CategoryMapper.toDTOList(categories),
          installments: InstallmentMapper.toDTOList(installments),
          budgets: BudgetMapper.toDTOList(budgets),
          exportedAt: new Date().toISOString(),
          version: '1.0.0',
        });
        const total = transactions.length + categories.length + installments.length + budgets.length;
        return success({ filePath, format: 'json', recordCount: total });
      }

      return failure(new ExportDataError('Formato inválido. Use "csv" ou "json"'));
    } catch (error) {
      return failure(new ExportDataError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

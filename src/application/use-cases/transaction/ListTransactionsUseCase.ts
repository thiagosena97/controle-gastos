import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { IListTransactionsUseCase } from '../../ports/in/IListTransactionsUseCase';
import { ITransactionRepository } from '../../ports/out/ITransactionRepository';
import { ListTransactionsFilterDTO, TransactionDTO } from '../../dto';
import { TransactionMapper } from '../../mappers/TransactionMapper';
import { MonthYear } from '../../../domain/value-objects/MonthYear';

class ListTransactionsError extends DomainError {
  constructor(reason: string) {
    super(`Erro ao listar transações: ${reason}`);
  }
}

export class ListTransactionsUseCase implements IListTransactionsUseCase {
  constructor(private readonly repository: ITransactionRepository) {}

  async execute(filter: ListTransactionsFilterDTO): Promise<Result<TransactionDTO[], DomainError>> {
    try {
      let mesAno: MonthYear | undefined;
      if (filter.mes && filter.ano) {
        const result = MonthYear.create(filter.mes, filter.ano);
        if (result.ok) mesAno = result.value;
      }

      let transactions;
      if (filter.categoriaId) {
        transactions = await this.repository.findByCategory(filter.userId, filter.categoriaId, mesAno);
      } else {
        transactions = await this.repository.findByUserId(filter.userId, mesAno);
      }

      return success(TransactionMapper.toDTOList(transactions));
    } catch (error) {
      return failure(new ListTransactionsError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

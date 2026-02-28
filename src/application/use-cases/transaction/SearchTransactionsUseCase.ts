import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { ISearchTransactionsUseCase } from '../../ports/in/ISearchTransactionsUseCase';
import { ITransactionRepository } from '../../ports/out/ITransactionRepository';
import { SearchTransactionsDTO, TransactionDTO } from '../../dto';
import { TransactionMapper } from '../../mappers/TransactionMapper';

class SearchTransactionsError extends DomainError {
  constructor(reason: string) {
    super(`Erro ao buscar transações: ${reason}`);
  }
}

export class SearchTransactionsUseCase implements ISearchTransactionsUseCase {
  constructor(private readonly repository: ITransactionRepository) {}

  async execute(dto: SearchTransactionsDTO): Promise<Result<TransactionDTO[], DomainError>> {
    try {
      if (!dto.query.trim()) {
        return success([]);
      }
      const transactions = await this.repository.search(dto.userId, dto.query);
      return success(TransactionMapper.toDTOList(transactions));
    } catch (error) {
      return failure(new SearchTransactionsError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

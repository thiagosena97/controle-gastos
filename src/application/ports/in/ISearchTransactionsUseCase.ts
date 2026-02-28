import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { SearchTransactionsDTO, TransactionDTO } from '../../dto';

export interface ISearchTransactionsUseCase {
  execute(dto: SearchTransactionsDTO): Promise<Result<TransactionDTO[], DomainError>>;
}

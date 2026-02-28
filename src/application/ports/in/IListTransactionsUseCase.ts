import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { ListTransactionsFilterDTO, TransactionDTO } from '../../dto';

export interface IListTransactionsUseCase {
  execute(filter: ListTransactionsFilterDTO): Promise<Result<TransactionDTO[], DomainError>>;
}

import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { UpdateTransactionDTO, TransactionDTO } from '../../dto';

export interface IUpdateTransactionUseCase {
  execute(dto: UpdateTransactionDTO): Promise<Result<TransactionDTO, DomainError>>;
}

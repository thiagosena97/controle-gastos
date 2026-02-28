import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { CreateTransactionDTO, TransactionDTO } from '../../dto';

export interface ICreateTransactionUseCase {
  execute(dto: CreateTransactionDTO): Promise<Result<TransactionDTO, DomainError>>;
}

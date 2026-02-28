import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { ICreateTransactionUseCase } from '../../ports/in/ICreateTransactionUseCase';
import { ITransactionRepository } from '../../ports/out/ITransactionRepository';
import { CreateTransactionDTO, TransactionDTO } from '../../dto';
import { TransactionMapper } from '../../mappers/TransactionMapper';

class CreateTransactionError extends DomainError {
  constructor(reason: string) {
    super(`Erro ao criar transação: ${reason}`);
  }
}

export class CreateTransactionUseCase implements ICreateTransactionUseCase {
  constructor(private readonly repository: ITransactionRepository) {}

  async execute(dto: CreateTransactionDTO): Promise<Result<TransactionDTO, DomainError>> {
    try {
      const id = crypto.randomUUID ? crypto.randomUUID() : `tx-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const transaction = TransactionMapper.toDomain(dto, id);
      if (!transaction) {
        return failure(new CreateTransactionError('Dados inválidos'));
      }
      await this.repository.save(transaction);
      return success(TransactionMapper.toDTO(transaction));
    } catch (error) {
      return failure(new CreateTransactionError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

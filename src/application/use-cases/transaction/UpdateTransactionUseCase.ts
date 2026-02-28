import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { IUpdateTransactionUseCase } from '../../ports/in/IUpdateTransactionUseCase';
import { ITransactionRepository } from '../../ports/out/ITransactionRepository';
import { UpdateTransactionDTO, TransactionDTO } from '../../dto';
import { TransactionMapper } from '../../mappers/TransactionMapper';
import { Money } from '../../../domain/value-objects/Money';
import { TransactionType } from '../../../domain/value-objects/TransactionType';
import { Transaction } from '../../../domain/entities/Transaction';

class UpdateTransactionError extends DomainError {
  constructor(reason: string) {
    super(`Erro ao atualizar transação: ${reason}`);
  }
}

export class UpdateTransactionUseCase implements IUpdateTransactionUseCase {
  constructor(private readonly repository: ITransactionRepository) {}

  async execute(dto: UpdateTransactionDTO): Promise<Result<TransactionDTO, DomainError>> {
    try {
      const existing = await this.repository.findById(dto.id);
      if (!existing) {
        return failure(new UpdateTransactionError('Transação não encontrada'));
      }

      const props = existing.toProps();

      if (dto.tipo !== undefined) {
        const tipo = TransactionType.fromString(dto.tipo);
        if (!tipo) return failure(new UpdateTransactionError('Tipo inválido'));
        props.tipo = tipo;
      }
      if (dto.valorCentavos !== undefined) {
        const money = Money.create(dto.valorCentavos);
        if (!money.ok) return failure(new UpdateTransactionError('Valor inválido'));
        props.valor = money.value;
      }
      if (dto.categoriaId !== undefined) props.categoriaId = dto.categoriaId;
      if (dto.subcategoria !== undefined) props.subcategoria = dto.subcategoria;
      if (dto.data !== undefined) props.data = new Date(dto.data);
      if (dto.recorrente !== undefined) props.recorrente = dto.recorrente;
      if (dto.descricao !== undefined) props.descricao = dto.descricao;

      const updated = new Transaction(props);
      await this.repository.update(updated);
      return success(TransactionMapper.toDTO(updated));
    } catch (error) {
      return failure(new UpdateTransactionError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}

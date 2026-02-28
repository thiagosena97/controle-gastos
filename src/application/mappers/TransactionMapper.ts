import { Transaction, TransactionProps } from '../../domain/entities/Transaction';
import { Money } from '../../domain/value-objects/Money';
import { TransactionType } from '../../domain/value-objects/TransactionType';
import { TransactionDTO, CreateTransactionDTO } from '../dto';

export class TransactionMapper {
  static toDTO(entity: Transaction): TransactionDTO {
    return {
      id: entity.id,
      userId: entity.userId,
      tipo: entity.tipo.value,
      valorCentavos: entity.valor.value,
      categoriaId: entity.categoriaId,
      subcategoria: entity.subcategoria,
      data: entity.data.toISOString(),
      recorrente: entity.recorrente,
      descricao: entity.descricao,
      createdAt: entity.createdAt.toISOString(),
    };
  }

  static toDTOList(entities: Transaction[]): TransactionDTO[] {
    return entities.map(TransactionMapper.toDTO);
  }

  static toDomain(dto: CreateTransactionDTO, id: string): Transaction | null {
    const tipo = TransactionType.fromString(dto.tipo);
    if (!tipo) return null;

    const moneyResult = Money.create(dto.valorCentavos);
    if (!moneyResult.ok) return null;

    return new Transaction({
      id,
      userId: dto.userId,
      tipo,
      valor: moneyResult.value,
      categoriaId: dto.categoriaId,
      subcategoria: dto.subcategoria,
      data: new Date(dto.data),
      recorrente: dto.recorrente,
      descricao: dto.descricao,
      createdAt: new Date(),
    });
  }
}

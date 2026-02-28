import { Money } from '../value-objects/Money';
import { TransactionType } from '../value-objects/TransactionType';

export interface TransactionProps {
  id: string;
  userId: string;
  tipo: TransactionType;
  valor: Money;
  categoriaId: string;
  subcategoria?: string;
  data: Date;
  recorrente: boolean;
  descricao: string;
  createdAt: Date;
}

export class Transaction {
  readonly id: string;
  readonly userId: string;
  readonly tipo: TransactionType;
  readonly valor: Money;
  readonly categoriaId: string;
  readonly subcategoria?: string;
  readonly data: Date;
  readonly recorrente: boolean;
  readonly descricao: string;
  readonly createdAt: Date;

  constructor(props: TransactionProps) {
    if (!props.descricao.trim()) {
      throw new Error('Descrição da transação é obrigatória');
    }
    if (props.valor.isZero()) {
      throw new Error('Valor da transação deve ser maior que zero');
    }
    this.id = props.id;
    this.userId = props.userId;
    this.tipo = props.tipo;
    this.valor = props.valor;
    this.categoriaId = props.categoriaId;
    this.subcategoria = props.subcategoria;
    this.data = props.data;
    this.recorrente = props.recorrente;
    this.descricao = props.descricao.trim();
    this.createdAt = props.createdAt;
  }

  isReceita(): boolean {
    return this.tipo.isReceita();
  }

  isDespesa(): boolean {
    return this.tipo.isDespesa();
  }

  get signedValue(): number {
    return this.isReceita() ? this.valor.value : -this.valor.value;
  }

  withValor(valor: Money): Transaction {
    return new Transaction({ ...this.toProps(), valor });
  }

  withDescricao(descricao: string): Transaction {
    return new Transaction({ ...this.toProps(), descricao });
  }

  withCategoria(categoriaId: string): Transaction {
    return new Transaction({ ...this.toProps(), categoriaId });
  }

  withData(data: Date): Transaction {
    return new Transaction({ ...this.toProps(), data });
  }

  toProps(): TransactionProps {
    return {
      id: this.id,
      userId: this.userId,
      tipo: this.tipo,
      valor: this.valor,
      categoriaId: this.categoriaId,
      subcategoria: this.subcategoria,
      data: this.data,
      recorrente: this.recorrente,
      descricao: this.descricao,
      createdAt: this.createdAt,
    };
  }
}

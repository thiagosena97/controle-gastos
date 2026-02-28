export type TransactionTypeValue = 'receita' | 'despesa';

export class TransactionType {
  private constructor(private readonly _value: TransactionTypeValue) {}

  static readonly RECEITA = new TransactionType('receita');
  static readonly DESPESA = new TransactionType('despesa');

  static fromString(value: string): TransactionType | null {
    if (value === 'receita') return TransactionType.RECEITA;
    if (value === 'despesa') return TransactionType.DESPESA;
    return null;
  }

  get value(): TransactionTypeValue {
    return this._value;
  }

  isReceita(): boolean {
    return this._value === 'receita';
  }

  isDespesa(): boolean {
    return this._value === 'despesa';
  }

  equals(other: TransactionType): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}

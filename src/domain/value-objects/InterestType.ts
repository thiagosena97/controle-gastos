export type InterestTypeValue = 'simples' | 'composto';

export class InterestType {
  private constructor(private readonly _value: InterestTypeValue) {}

  static readonly SIMPLES = new InterestType('simples');
  static readonly COMPOSTO = new InterestType('composto');

  static fromString(value: string): InterestType | null {
    if (value === 'simples') return InterestType.SIMPLES;
    if (value === 'composto') return InterestType.COMPOSTO;
    return null;
  }

  get value(): InterestTypeValue {
    return this._value;
  }

  isSimples(): boolean {
    return this._value === 'simples';
  }

  isComposto(): boolean {
    return this._value === 'composto';
  }

  equals(other: InterestType): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}

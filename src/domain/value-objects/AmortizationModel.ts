export type AmortizationModelValue = 'PRICE' | 'SAC' | 'personalizado';

export class AmortizationModel {
  private constructor(private readonly _value: AmortizationModelValue) {}

  static readonly PRICE = new AmortizationModel('PRICE');
  static readonly SAC = new AmortizationModel('SAC');
  static readonly PERSONALIZADO = new AmortizationModel('personalizado');

  static fromString(value: string): AmortizationModel | null {
    if (value === 'PRICE') return AmortizationModel.PRICE;
    if (value === 'SAC') return AmortizationModel.SAC;
    if (value === 'personalizado') return AmortizationModel.PERSONALIZADO;
    return null;
  }

  get value(): AmortizationModelValue {
    return this._value;
  }

  isPRICE(): boolean {
    return this._value === 'PRICE';
  }

  isSAC(): boolean {
    return this._value === 'SAC';
  }

  isPersonalizado(): boolean {
    return this._value === 'personalizado';
  }

  equals(other: AmortizationModel): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}

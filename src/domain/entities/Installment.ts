import { Money } from '../value-objects/Money';
import { Percentage } from '../value-objects/Percentage';
import { InterestType } from '../value-objects/InterestType';
import { AmortizationModel } from '../value-objects/AmortizationModel';

export interface InstallmentProps {
  id: string;
  userId: string;
  descricao: string;
  valorTotal: Money;
  numeroParcelas: number;
  taxaJuros: Percentage;
  tipoJuros: InterestType;
  modeloAmortizacao: AmortizationModel;
  createdAt: Date;
}

export class Installment {
  readonly id: string;
  readonly userId: string;
  readonly descricao: string;
  readonly valorTotal: Money;
  readonly numeroParcelas: number;
  readonly taxaJuros: Percentage;
  readonly tipoJuros: InterestType;
  readonly modeloAmortizacao: AmortizationModel;
  readonly createdAt: Date;

  constructor(props: InstallmentProps) {
    if (!props.descricao.trim()) {
      throw new Error('Descrição do parcelamento é obrigatória');
    }
    if (props.valorTotal.isZero()) {
      throw new Error('Valor total deve ser maior que zero');
    }
    if (props.numeroParcelas < 2) {
      throw new Error('Número de parcelas deve ser no mínimo 2');
    }
    this.id = props.id;
    this.userId = props.userId;
    this.descricao = props.descricao.trim();
    this.valorTotal = props.valorTotal;
    this.numeroParcelas = props.numeroParcelas;
    this.taxaJuros = props.taxaJuros;
    this.tipoJuros = props.tipoJuros;
    this.modeloAmortizacao = props.modeloAmortizacao;
    this.createdAt = props.createdAt;
  }

  get valorParcelaBase(): Money {
    return this.valorTotal.multiply(1 / this.numeroParcelas);
  }

  toProps(): InstallmentProps {
    return {
      id: this.id,
      userId: this.userId,
      descricao: this.descricao,
      valorTotal: this.valorTotal,
      numeroParcelas: this.numeroParcelas,
      taxaJuros: this.taxaJuros,
      tipoJuros: this.tipoJuros,
      modeloAmortizacao: this.modeloAmortizacao,
      createdAt: this.createdAt,
    };
  }
}

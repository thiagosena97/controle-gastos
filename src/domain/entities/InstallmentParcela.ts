import { Money } from '../value-objects/Money';

export interface InstallmentParcelaProps {
  numero: number;
  valorAmortizacao: Money;
  valorJuros: Money;
  valorParcela: Money;
  saldoDevedor: Money;
}

export class InstallmentParcela {
  readonly numero: number;
  readonly valorAmortizacao: Money;
  readonly valorJuros: Money;
  readonly valorParcela: Money;
  readonly saldoDevedor: Money;

  constructor(props: InstallmentParcelaProps) {
    this.numero = props.numero;
    this.valorAmortizacao = props.valorAmortizacao;
    this.valorJuros = props.valorJuros;
    this.valorParcela = props.valorParcela;
    this.saldoDevedor = props.saldoDevedor;
  }
}

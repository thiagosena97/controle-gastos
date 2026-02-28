import { Money } from '../value-objects/Money';
import { Percentage } from '../value-objects/Percentage';
import { InterestType } from '../value-objects/InterestType';
import { AmortizationModel } from '../value-objects/AmortizationModel';
import { Installment } from '../entities/Installment';
import { InstallmentParcela } from '../entities/InstallmentParcela';
import { InterestCalculationService } from './InterestCalculationService';

export class AmortizationService {
  private interestService = new InterestCalculationService();

  generateTable(installment: Installment): InstallmentParcela[] {
    if (installment.modeloAmortizacao.isSAC()) {
      return this.generateSACTable(installment);
    }
    if (installment.modeloAmortizacao.isPRICE()) {
      return this.generatePRICETable(installment);
    }
    // Personalizado: same as basic formula from requirements
    return this.generatePersonalizadoTable(installment);
  }

  /**
   * SAC: Fixed amortization, decreasing interest.
   * amortizacao = valorTotal / numeroParcelas
   * juros_i = taxa * saldoDevedor_i
   * parcela_i = amortizacao + juros_i
   */
  private generateSACTable(installment: Installment): InstallmentParcela[] {
    const parcelas: InstallmentParcela[] = [];
    const amortizacao = installment.valorTotal.multiply(1 / installment.numeroParcelas);
    let saldoDevedor = installment.valorTotal;

    for (let i = 1; i <= installment.numeroParcelas; i++) {
      const juros = this.interestService.calculateInterest(
        saldoDevedor,
        installment.taxaJuros,
        installment.tipoJuros,
      );
      const valorParcela = amortizacao.add(juros);
      const subtractResult = saldoDevedor.subtract(amortizacao);
      saldoDevedor = subtractResult.ok ? subtractResult.value : Money.zero();

      parcelas.push(
        new InstallmentParcela({
          numero: i,
          valorAmortizacao: amortizacao,
          valorJuros: juros,
          valorParcela,
          saldoDevedor,
        }),
      );
    }

    return parcelas;
  }

  /**
   * PRICE: Fixed installment, decreasing interest, increasing amortization.
   * parcela = PV * [r(1+r)^n] / [(1+r)^n - 1]
   * juros_i = taxa * saldoDevedor_i
   * amortizacao_i = parcela - juros_i
   */
  private generatePRICETable(installment: Installment): InstallmentParcela[] {
    const parcelas: InstallmentParcela[] = [];
    const valorParcela = this.interestService.calculatePriceInstallment(
      installment.valorTotal,
      installment.taxaJuros,
      installment.numeroParcelas,
    );
    let saldoDevedor = installment.valorTotal;

    for (let i = 1; i <= installment.numeroParcelas; i++) {
      const juros = this.interestService.calculateInterest(
        saldoDevedor,
        installment.taxaJuros,
        installment.tipoJuros,
      );
      const amortizacao = valorParcela.subtractAllowNegative(juros);
      saldoDevedor = saldoDevedor.subtractAllowNegative(amortizacao);

      // Fix rounding on last installment
      if (i === installment.numeroParcelas) {
        saldoDevedor = Money.zero();
      }

      parcelas.push(
        new InstallmentParcela({
          numero: i,
          valorAmortizacao: amortizacao,
          valorJuros: juros,
          valorParcela,
          saldoDevedor,
        }),
      );
    }

    return parcelas;
  }

  /**
   * Personalizado (from requirements):
   * valorParcelaBase = valorTotal / numeroParcelas
   * juros_i = taxa * (valorTotal - somaParcBasesPagas)
   * parcela_i = valorParcelaBase + juros_i
   *
   * Example: Parcela 01 = 700, Total = 3500, Restante = 2800, Juros = 5% * 2800 = 140
   */
  private generatePersonalizadoTable(installment: Installment): InstallmentParcela[] {
    const parcelas: InstallmentParcela[] = [];
    const valorParcelaBase = installment.valorTotal.multiply(1 / installment.numeroParcelas);
    let somaParcelasPagas = Money.zero();

    for (let i = 1; i <= installment.numeroParcelas; i++) {
      // After paying parcela base, remaining = total - soma pagas
      somaParcelasPagas = somaParcelasPagas.add(valorParcelaBase);
      const restante = installment.valorTotal.subtractAllowNegative(somaParcelasPagas);

      const juros = this.interestService.calculateInterest(
        restante,
        installment.taxaJuros,
        installment.tipoJuros,
      );

      const valorParcela = valorParcelaBase.add(juros);

      parcelas.push(
        new InstallmentParcela({
          numero: i,
          valorAmortizacao: valorParcelaBase,
          valorJuros: juros,
          valorParcela,
          saldoDevedor: restante,
        }),
      );
    }

    return parcelas;
  }

  getTotalPaid(parcelas: InstallmentParcela[]): Money {
    return parcelas.reduce(
      (total, p) => total.add(p.valorParcela),
      Money.zero(),
    );
  }

  getTotalInterest(parcelas: InstallmentParcela[]): Money {
    return parcelas.reduce(
      (total, p) => total.add(p.valorJuros),
      Money.zero(),
    );
  }
}

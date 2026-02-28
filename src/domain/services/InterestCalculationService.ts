import { Money } from '../value-objects/Money';
import { Percentage } from '../value-objects/Percentage';
import { InterestType } from '../value-objects/InterestType';

export class InterestCalculationService {
  /**
   * Calculate interest on remaining balance.
   * Simple: juros = taxa * saldoDevedor
   * Compound: juros = saldoDevedor * ((1 + taxa)^1 - 1) = same for single period
   * For monthly compound, the rate is applied each period.
   */
  calculateInterest(
    saldoDevedor: Money,
    taxa: Percentage,
    tipoJuros: InterestType,
  ): Money {
    if (saldoDevedor.isZero()) return Money.zero();

    const rate = taxa.decimal;

    if (tipoJuros.isSimples()) {
      // Simple interest: juros = saldoDevedor * taxa
      return saldoDevedor.multiply(rate);
    }

    // Compound interest per period: juros = saldoDevedor * ((1 + taxa) - 1)
    // For a single period, compound = simple. The difference shows across periods
    // because saldoDevedor already includes accumulated interest effect.
    const compoundFactor = Math.pow(1 + rate, 1) - 1;
    return saldoDevedor.multiply(compoundFactor);
  }

  /**
   * Calculate total amount with compound interest over multiple periods.
   * montanteFinal = principal * (1 + taxa)^periodos
   */
  calculateCompoundTotal(
    principal: Money,
    taxa: Percentage,
    periodos: number,
  ): Money {
    const rate = taxa.decimal;
    const factor = Math.pow(1 + rate, periodos);
    return principal.multiply(factor);
  }

  /**
   * Calculate PRICE fixed installment value.
   * PMT = PV * [r(1+r)^n] / [(1+r)^n - 1]
   */
  calculatePriceInstallment(
    valorTotal: Money,
    taxa: Percentage,
    numeroParcelas: number,
  ): Money {
    const rate = taxa.decimal;
    if (rate === 0) {
      return valorTotal.multiply(1 / numeroParcelas);
    }
    const factor = Math.pow(1 + rate, numeroParcelas);
    const pmt = (rate * factor) / (factor - 1);
    return valorTotal.multiply(pmt);
  }
}

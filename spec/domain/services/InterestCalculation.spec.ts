import { InterestCalculationService } from '../../../src/domain/services/InterestCalculationService';
import { Money } from '../../../src/domain/value-objects/Money';
import { Percentage } from '../../../src/domain/value-objects/Percentage';
import { InterestType } from '../../../src/domain/value-objects/InterestType';

describe('InterestCalculationService', () => {
  const service = new InterestCalculationService();

  it('should calculate simple interest', () => {
    const saldo = Money.create(280000); // R$2800
    const taxa = Percentage.create(500); // 5%
    if (saldo.ok && taxa.ok) {
      const juros = service.calculateInterest(saldo.value, taxa.value, InterestType.SIMPLES);
      expect(juros.value).toBe(14000); // R$140
    }
  });

  it('should return zero interest on zero balance', () => {
    const taxa = Percentage.create(500);
    if (taxa.ok) {
      const juros = service.calculateInterest(Money.zero(), taxa.value, InterestType.SIMPLES);
      expect(juros.value).toBe(0);
    }
  });

  it('should calculate PRICE installment', () => {
    const total = Money.create(350000); // R$3500
    const taxa = Percentage.create(500); // 5%
    if (total.ok && taxa.ok) {
      const pmt = service.calculatePriceInstallment(total.value, taxa.value, 5);
      // PMT should be around R$808.39
      expect(pmt.value).toBeGreaterThan(80000);
      expect(pmt.value).toBeLessThan(82000);
    }
  });

  it('should handle zero rate for PRICE', () => {
    const total = Money.create(100000); // R$1000
    const taxa = Percentage.create(0);
    if (total.ok && taxa.ok) {
      const pmt = service.calculatePriceInstallment(total.value, taxa.value, 5);
      expect(pmt.value).toBe(20000); // R$200 each
    }
  });
});

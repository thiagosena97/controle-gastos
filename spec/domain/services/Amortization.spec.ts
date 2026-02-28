import { AmortizationService } from '../../../src/domain/services/AmortizationService';
import { AmortizationModel } from '../../../src/domain/value-objects/AmortizationModel';
import { InterestType } from '../../../src/domain/value-objects/InterestType';
import { fixtures } from '../__fixtures__';

describe('AmortizationService', () => {
  const service = new AmortizationService();

  describe('Personalizado (requirement formula)', () => {
    it('should match the required example: R$3500, 5 parcelas, 5%', () => {
      const inst = fixtures.installment();
      const table = service.generateTable(inst);

      expect(table).toHaveLength(5);

      // Parcela 1: base=700, restante after paying=2800, juros=5%*2800=140
      expect(table[0].numero).toBe(1);
      expect(table[0].valorAmortizacao.value).toBe(70000); // R$700
      expect(table[0].valorJuros.value).toBe(14000);       // R$140
      expect(table[0].saldoDevedor.value).toBe(280000);     // R$2800

      // Last parcela should have zero remaining
      expect(table[4].saldoDevedor.value).toBe(0);
    });
  });

  describe('SAC', () => {
    it('should have fixed amortization and decreasing interest', () => {
      const inst = fixtures.installment({ modeloAmortizacao: AmortizationModel.SAC });
      const table = service.generateTable(inst);

      expect(table).toHaveLength(5);
      // All amortizations should be equal
      const amort = table[0].valorAmortizacao.value;
      table.forEach((p) => expect(p.valorAmortizacao.value).toBe(amort));

      // Interest should decrease
      for (let i = 1; i < table.length; i++) {
        expect(table[i].valorJuros.value).toBeLessThanOrEqual(table[i - 1].valorJuros.value);
      }
    });
  });

  describe('PRICE', () => {
    it('should have approximately equal installments', () => {
      const inst = fixtures.installment({ modeloAmortizacao: AmortizationModel.PRICE });
      const table = service.generateTable(inst);

      expect(table).toHaveLength(5);
      // All parcelas should be approximately equal
      const first = table[0].valorParcela.value;
      table.forEach((p) => {
        expect(Math.abs(p.valorParcela.value - first)).toBeLessThan(2); // rounding tolerance
      });

      // Last saldo should be zero
      expect(table[4].saldoDevedor.value).toBe(0);
    });
  });

  it('should calculate total paid', () => {
    const inst = fixtures.installment();
    const table = service.generateTable(inst);
    const total = service.getTotalPaid(table);
    expect(total.value).toBeGreaterThan(inst.valorTotal.value);
  });

  it('should calculate total interest', () => {
    const inst = fixtures.installment();
    const table = service.generateTable(inst);
    const interest = service.getTotalInterest(table);
    expect(interest.value).toBeGreaterThan(0);
  });
});

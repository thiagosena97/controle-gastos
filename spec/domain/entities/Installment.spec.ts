import { fixtures } from '../__fixtures__';

describe('Installment', () => {
  it('should create a valid installment', () => {
    const inst = fixtures.installment();
    expect(inst.descricao).toBe('Notebook');
    expect(inst.numeroParcelas).toBe(5);
  });

  it('should reject empty descricao', () => {
    expect(() => fixtures.installment({ descricao: '' })).toThrow();
  });

  it('should reject zero valorTotal', () => {
    expect(() => fixtures.installment({ valorTotal: fixtures.money.zero() })).toThrow();
  });

  it('should reject less than 2 parcelas', () => {
    expect(() => fixtures.installment({ numeroParcelas: 1 })).toThrow();
  });

  it('should calculate valorParcelaBase', () => {
    const inst = fixtures.installment();
    // R$3500 / 5 = R$700
    expect(inst.valorParcelaBase.value).toBe(70000);
  });
});

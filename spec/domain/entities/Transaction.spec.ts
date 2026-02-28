import { fixtures } from '../__fixtures__';

describe('Transaction', () => {
  it('should create a valid transaction', () => {
    const tx = fixtures.transaction();
    expect(tx.id).toBe('tx-1');
    expect(tx.descricao).toBe('Supermercado');
    expect(tx.isDespesa()).toBe(true);
  });

  it('should reject empty descricao', () => {
    expect(() => fixtures.transaction({ descricao: '' })).toThrow();
    expect(() => fixtures.transaction({ descricao: '  ' })).toThrow();
  });

  it('should reject zero valor', () => {
    expect(() => fixtures.transaction({ valor: fixtures.money.zero() })).toThrow();
  });

  it('should return negative signedValue for despesa', () => {
    const tx = fixtures.transaction();
    expect(tx.signedValue).toBeLessThan(0);
  });

  it('should return positive signedValue for receita', () => {
    const tx = fixtures.receita();
    expect(tx.signedValue).toBeGreaterThan(0);
  });

  it('should create immutable copy with withDescricao', () => {
    const tx = fixtures.transaction();
    const updated = tx.withDescricao('Farmácia');
    expect(updated.descricao).toBe('Farmácia');
    expect(tx.descricao).toBe('Supermercado');
  });
});

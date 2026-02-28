import { fixtures } from '../__fixtures__';

describe('Category', () => {
  it('should create a valid category', () => {
    const cat = fixtures.category();
    expect(cat.nome).toBe('Alimentação');
    expect(cat.isEssencial()).toBe(true);
    expect(cat.isSuperflua()).toBe(false);
  });

  it('should reject empty nome', () => {
    expect(() => fixtures.category({ nome: '' })).toThrow();
    expect(() => fixtures.category({ nome: '  ' })).toThrow();
  });

  it('should trim nome', () => {
    const cat = fixtures.category({ nome: '  Lazer  ' });
    expect(cat.nome).toBe('Lazer');
  });

  it('should create immutable copy with withNome', () => {
    const cat = fixtures.category();
    const updated = cat.withNome('Transporte');
    expect(updated.nome).toBe('Transporte');
    expect(cat.nome).toBe('Alimentação');
  });
});

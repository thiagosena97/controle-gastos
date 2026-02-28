import { Percentage } from '../../../src/domain/value-objects/Percentage';
import { Money } from '../../../src/domain/value-objects/Money';

describe('Percentage', () => {
  it('should create with valid basis points', () => {
    const result = Percentage.create(500);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.value).toBe(500);
      expect(result.value.percent).toBe(5);
      expect(result.value.decimal).toBe(0.05);
    }
  });

  it('should reject negative basis points', () => {
    expect(Percentage.create(-1).ok).toBe(false);
  });

  it('should reject basis points above 10000', () => {
    expect(Percentage.create(10001).ok).toBe(false);
  });

  it('should create from percent', () => {
    const result = Percentage.fromPercent(5);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value.value).toBe(500);
  });

  it('should apply to Money', () => {
    const pct = Percentage.create(500);
    const money = Money.create(10000);
    if (pct.ok && money.ok) {
      const applied = pct.value.applyTo(money.value);
      expect(applied.value).toBe(500); // 5% of R$100 = R$5.00
    }
  });

  it('should format correctly', () => {
    const pct = Percentage.create(550);
    if (pct.ok) expect(pct.value.format()).toBe('5.50%');
  });
});

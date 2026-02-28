import { Money } from '../../../src/domain/value-objects/Money';

describe('Money', () => {
  it('should create with valid cents', () => {
    const result = Money.create(1000);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.value).toBe(1000);
      expect(result.value.reais).toBe(10);
    }
  });

  it('should reject negative cents', () => {
    const result = Money.create(-100);
    expect(result.ok).toBe(false);
  });

  it('should reject non-integer cents', () => {
    const result = Money.create(10.5);
    expect(result.ok).toBe(false);
  });

  it('should create zero', () => {
    const zero = Money.zero();
    expect(zero.value).toBe(0);
    expect(zero.isZero()).toBe(true);
  });

  it('should create from reais', () => {
    const result = Money.fromReais(10.50);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value.value).toBe(1050);
  });

  it('should add correctly', () => {
    const a = Money.create(1000);
    const b = Money.create(2000);
    if (a.ok && b.ok) {
      const sum = a.value.add(b.value);
      expect(sum.value).toBe(3000);
    }
  });

  it('should subtract correctly', () => {
    const a = Money.create(3000);
    const b = Money.create(1000);
    if (a.ok && b.ok) {
      const result = a.value.subtract(b.value);
      expect(result.ok).toBe(true);
      if (result.ok) expect(result.value.value).toBe(2000);
    }
  });

  it('should fail subtract when result is negative', () => {
    const a = Money.create(1000);
    const b = Money.create(3000);
    if (a.ok && b.ok) {
      const result = a.value.subtract(b.value);
      expect(result.ok).toBe(false);
    }
  });

  it('should subtractAllowNegative', () => {
    const a = Money.create(1000);
    const b = Money.create(3000);
    if (a.ok && b.ok) {
      const result = a.value.subtractAllowNegative(b.value);
      expect(result.value).toBe(-2000);
    }
  });

  it('should multiply correctly', () => {
    const m = Money.create(1000);
    if (m.ok) {
      const result = m.value.multiply(1.5);
      expect(result.value).toBe(1500);
    }
  });

  it('should compare correctly', () => {
    const a = Money.create(3000);
    const b = Money.create(1000);
    if (a.ok && b.ok) {
      expect(a.value.isGreaterThan(b.value)).toBe(true);
      expect(b.value.isGreaterThan(a.value)).toBe(false);
      expect(a.value.equals(a.value)).toBe(true);
    }
  });
});

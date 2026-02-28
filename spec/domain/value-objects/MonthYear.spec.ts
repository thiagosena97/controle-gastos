import { MonthYear } from '../../../src/domain/value-objects/MonthYear';

describe('MonthYear', () => {
  it('should create valid month/year', () => {
    const result = MonthYear.create(1, 2025);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.month).toBe(1);
      expect(result.value.year).toBe(2025);
    }
  });

  it('should reject invalid month', () => {
    expect(MonthYear.create(0, 2025).ok).toBe(false);
    expect(MonthYear.create(13, 2025).ok).toBe(false);
  });

  it('should navigate next/previous', () => {
    const jan = MonthYear.create(1, 2025);
    if (jan.ok) {
      const feb = jan.value.next();
      expect(feb.month).toBe(2);
      expect(feb.year).toBe(2025);

      const dec = jan.value.previous();
      expect(dec.month).toBe(12);
      expect(dec.year).toBe(2024);
    }
  });

  it('should wrap year on Dec->Jan', () => {
    const dec = MonthYear.create(12, 2024);
    if (dec.ok) {
      const jan = dec.value.next();
      expect(jan.month).toBe(1);
      expect(jan.year).toBe(2025);
    }
  });

  it('should compare correctly', () => {
    const a = MonthYear.create(1, 2025);
    const b = MonthYear.create(3, 2025);
    if (a.ok && b.ok) {
      expect(a.value.isBefore(b.value)).toBe(true);
      expect(b.value.isAfter(a.value)).toBe(true);
      expect(a.value.equals(a.value)).toBe(true);
    }
  });

  it('should generate key', () => {
    const result = MonthYear.create(3, 2025);
    if (result.ok) expect(result.value.toKey()).toBe('2025-03');
  });
});

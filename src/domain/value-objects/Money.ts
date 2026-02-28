import { Result, success, failure } from '../../shared/types/Result';
import { InvalidMoneyError } from '../errors/InvalidMoneyError';

export class Money {
  private constructor(private readonly cents: number) {}

  static create(cents: number): Result<Money, InvalidMoneyError> {
    if (!Number.isInteger(cents) || cents < 0) {
      return failure(new InvalidMoneyError(cents));
    }
    return success(new Money(cents));
  }

  static zero(): Money {
    return new Money(0);
  }

  static fromReais(reais: number): Result<Money, InvalidMoneyError> {
    const cents = Math.round(reais * 100);
    if (cents < 0) {
      return failure(new InvalidMoneyError(cents));
    }
    return success(new Money(cents));
  }

  get value(): number {
    return this.cents;
  }

  get reais(): number {
    return this.cents / 100;
  }

  add(other: Money): Money {
    return new Money(this.cents + other.cents);
  }

  subtract(other: Money): Result<Money, InvalidMoneyError> {
    const result = this.cents - other.cents;
    if (result < 0) {
      return failure(new InvalidMoneyError(result));
    }
    return success(new Money(result));
  }

  subtractAllowNegative(other: Money): Money {
    return new Money(this.cents - other.cents);
  }

  multiply(factor: number): Money {
    return new Money(Math.round(this.cents * factor));
  }

  isGreaterThan(other: Money): boolean {
    return this.cents > other.cents;
  }

  isGreaterThanOrEqual(other: Money): boolean {
    return this.cents >= other.cents;
  }

  isZero(): boolean {
    return this.cents === 0;
  }

  equals(other: Money): boolean {
    return this.cents === other.cents;
  }

  format(): string {
    return (this.cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  toString(): string {
    return this.format();
  }
}

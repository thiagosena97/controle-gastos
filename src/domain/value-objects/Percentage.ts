import { Result, success, failure } from '../../shared/types/Result';
import { InvalidPercentageError } from '../errors/InvalidPercentageError';

export class Percentage {
  private constructor(private readonly basisPoints: number) {}

  static create(basisPoints: number): Result<Percentage, InvalidPercentageError> {
    if (!Number.isInteger(basisPoints) || basisPoints < 0 || basisPoints > 10000) {
      return failure(new InvalidPercentageError(basisPoints));
    }
    return success(new Percentage(basisPoints));
  }

  static fromPercent(percent: number): Result<Percentage, InvalidPercentageError> {
    const bp = Math.round(percent * 100);
    if (bp < 0 || bp > 10000) {
      return failure(new InvalidPercentageError(bp));
    }
    return success(new Percentage(bp));
  }

  get value(): number {
    return this.basisPoints;
  }

  get decimal(): number {
    return this.basisPoints / 10000;
  }

  get percent(): number {
    return this.basisPoints / 100;
  }

  applyTo(money: import('./Money').Money): import('./Money').Money {
    return money.multiply(this.decimal);
  }

  equals(other: Percentage): boolean {
    return this.basisPoints === other.basisPoints;
  }

  format(): string {
    return `${this.percent.toFixed(2)}%`;
  }

  toString(): string {
    return this.format();
  }
}

import { Result, success, failure } from '../../shared/types/Result';
import { DomainError } from '../errors/DomainError';

export class InvalidMonthYearError extends DomainError {
  constructor(month: number, year: number) {
    super(`Mês/Ano inválido: ${month}/${year}`);
  }
}

export class MonthYear {
  private constructor(
    private readonly _month: number,
    private readonly _year: number,
  ) {}

  static create(month: number, year: number): Result<MonthYear, InvalidMonthYearError> {
    if (!Number.isInteger(month) || month < 1 || month > 12) {
      return failure(new InvalidMonthYearError(month, year));
    }
    if (!Number.isInteger(year) || year < 2000 || year > 2100) {
      return failure(new InvalidMonthYearError(month, year));
    }
    return success(new MonthYear(month, year));
  }

  static fromDate(date: Date): MonthYear {
    return new MonthYear(date.getMonth() + 1, date.getFullYear());
  }

  static current(): MonthYear {
    return MonthYear.fromDate(new Date());
  }

  get month(): number {
    return this._month;
  }

  get year(): number {
    return this._year;
  }

  get startDate(): Date {
    return new Date(this._year, this._month - 1, 1);
  }

  get endDate(): Date {
    return new Date(this._year, this._month, 0, 23, 59, 59, 999);
  }

  next(): MonthYear {
    if (this._month === 12) {
      return new MonthYear(1, this._year + 1);
    }
    return new MonthYear(this._month + 1, this._year);
  }

  previous(): MonthYear {
    if (this._month === 1) {
      return new MonthYear(12, this._year - 1);
    }
    return new MonthYear(this._month - 1, this._year);
  }

  equals(other: MonthYear): boolean {
    return this._month === other._month && this._year === other._year;
  }

  isBefore(other: MonthYear): boolean {
    if (this._year !== other._year) return this._year < other._year;
    return this._month < other._month;
  }

  isAfter(other: MonthYear): boolean {
    if (this._year !== other._year) return this._year > other._year;
    return this._month > other._month;
  }

  toKey(): string {
    return `${this._year}-${String(this._month).padStart(2, '0')}`;
  }

  format(): string {
    const months = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
    ];
    return `${months[this._month - 1]} ${this._year}`;
  }

  toString(): string {
    return this.toKey();
  }
}

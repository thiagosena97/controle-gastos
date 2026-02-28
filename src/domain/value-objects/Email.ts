import { Result, success, failure } from '../../shared/types/Result';
import { DomainError } from '../errors/DomainError';

export class InvalidEmailError extends DomainError {
  constructor(value: string) {
    super(`Email inválido: ${value}`);
  }
}

export class Email {
  private static readonly EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  private constructor(private readonly address: string) {}

  static create(email: string): Result<Email, InvalidEmailError> {
    const trimmed = email.trim().toLowerCase();
    if (!Email.EMAIL_REGEX.test(trimmed)) {
      return failure(new InvalidEmailError(email));
    }
    return success(new Email(trimmed));
  }

  get value(): string {
    return this.address;
  }

  equals(other: Email): boolean {
    return this.address === other.address;
  }

  toString(): string {
    return this.address;
  }
}

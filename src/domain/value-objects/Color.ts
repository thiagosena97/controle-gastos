import { Result, success, failure } from '../../shared/types/Result';
import { DomainError } from '../errors/DomainError';

export class InvalidColorError extends DomainError {
  constructor(value: string) {
    super(`Cor inválida: ${value}. Use formato hexadecimal (#RRGGBB).`);
  }
}

export class Color {
  private static readonly HEX_REGEX = /^#[0-9A-Fa-f]{6}$/;

  private constructor(private readonly hex: string) {}

  static create(hex: string): Result<Color, InvalidColorError> {
    if (!Color.HEX_REGEX.test(hex)) {
      return failure(new InvalidColorError(hex));
    }
    return success(new Color(hex.toUpperCase()));
  }

  get value(): string {
    return this.hex;
  }

  equals(other: Color): boolean {
    return this.hex === other.hex;
  }

  toString(): string {
    return this.hex;
  }
}

import { DomainError } from './DomainError';
export class InvalidPercentageError extends DomainError {
  constructor(value: number) {
    super(`Percentual inválido: ${value}. Use valores em pontos base (0-10000).`);
  }
}

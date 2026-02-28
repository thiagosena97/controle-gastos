import { DomainError } from './DomainError';
export class InvalidMoneyError extends DomainError {
  constructor(value: number) {
    super(`Valor monetário inválido: ${value}. Use valores em centavos (inteiro não-negativo).`);
  }
}

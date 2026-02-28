import { DomainError } from './DomainError';
export class InvalidInstallmentError extends DomainError {
  constructor(reason: string) {
    super(`Parcelamento inválido: ${reason}`);
  }
}

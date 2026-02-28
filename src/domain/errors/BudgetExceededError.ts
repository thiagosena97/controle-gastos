import { DomainError } from './DomainError';
export class BudgetExceededError extends DomainError {
  constructor(categoryName: string, limitCents: number, spentCents: number) {
    super(`Orçamento excedido para ${categoryName}: limite ${limitCents}, gasto ${spentCents}`);
    this.categoryName = categoryName;
    this.limitCents = limitCents;
    this.spentCents = spentCents;
  }
  readonly categoryName: string;
  readonly limitCents: number;
  readonly spentCents: number;
}

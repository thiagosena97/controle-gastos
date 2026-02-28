import { Money } from '../value-objects/Money';
import { MonthYear } from '../value-objects/MonthYear';

export interface BudgetProps {
  id: string;
  userId: string;
  categoriaId: string;
  limite: Money;
  mesAno: MonthYear;
  createdAt: Date;
}

export class Budget {
  readonly id: string;
  readonly userId: string;
  readonly categoriaId: string;
  readonly limite: Money;
  readonly mesAno: MonthYear;
  readonly createdAt: Date;

  constructor(props: BudgetProps) {
    if (props.limite.isZero()) {
      throw new Error('Limite do orçamento deve ser maior que zero');
    }
    this.id = props.id;
    this.userId = props.userId;
    this.categoriaId = props.categoriaId;
    this.limite = props.limite;
    this.mesAno = props.mesAno;
    this.createdAt = props.createdAt;
  }

  checkSpending(spent: Money): BudgetStatus {
    const ratio = spent.value / this.limite.value;
    if (ratio >= 1.0) {
      return BudgetStatus.EXCEEDED;
    }
    if (ratio >= 0.8) {
      return BudgetStatus.WARNING;
    }
    return BudgetStatus.OK;
  }

  getUsagePercentage(spent: Money): number {
    if (this.limite.isZero()) return 0;
    return (spent.value / this.limite.value) * 100;
  }

  getRemainingAmount(spent: Money): Money {
    const result = this.limite.subtract(spent);
    if (!result.ok) {
      return Money.zero();
    }
    return result.value;
  }

  withLimite(limite: Money): Budget {
    return new Budget({ ...this.toProps(), limite });
  }

  toProps(): BudgetProps {
    return {
      id: this.id,
      userId: this.userId,
      categoriaId: this.categoriaId,
      limite: this.limite,
      mesAno: this.mesAno,
      createdAt: this.createdAt,
    };
  }
}

export enum BudgetStatus {
  OK = 'ok',
  WARNING = 'warning',
  EXCEEDED = 'exceeded',
}

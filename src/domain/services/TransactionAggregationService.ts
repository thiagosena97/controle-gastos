import { Money } from '../value-objects/Money';
import { Transaction } from '../entities/Transaction';
import { MonthYear } from '../value-objects/MonthYear';

export interface CategoryTotal {
  categoriaId: string;
  total: Money;
  count: number;
}

export interface MonthlyTotal {
  mesAno: MonthYear;
  receitas: Money;
  despesas: Money;
  saldo: Money;
}

export class TransactionAggregationService {
  totalReceitas(transactions: Transaction[]): Money {
    return transactions
      .filter((t) => t.isReceita())
      .reduce((total, t) => total.add(t.valor), Money.zero());
  }

  totalDespesas(transactions: Transaction[]): Money {
    return transactions
      .filter((t) => t.isDespesa())
      .reduce((total, t) => total.add(t.valor), Money.zero());
  }

  saldo(transactions: Transaction[]): Money {
    const receitas = this.totalReceitas(transactions);
    const despesas = this.totalDespesas(transactions);
    return receitas.subtractAllowNegative(despesas);
  }

  totalByCategory(transactions: Transaction[]): CategoryTotal[] {
    const map = new Map<string, { total: number; count: number }>();

    for (const t of transactions) {
      const existing = map.get(t.categoriaId) || { total: 0, count: 0 };
      existing.total += t.valor.value;
      existing.count += 1;
      map.set(t.categoriaId, existing);
    }

    const result: CategoryTotal[] = [];
    for (const [categoriaId, data] of map) {
      const moneyResult = Money.create(data.total);
      if (moneyResult.ok) {
        result.push({ categoriaId, total: moneyResult.value, count: data.count });
      }
    }
    return result.sort((a, b) => b.total.value - a.total.value);
  }

  filterByMonth(transactions: Transaction[], mesAno: MonthYear): Transaction[] {
    return transactions.filter((t) => {
      const tMonth = t.data.getMonth() + 1;
      const tYear = t.data.getFullYear();
      return tMonth === mesAno.month && tYear === mesAno.year;
    });
  }

  monthlyTotals(transactions: Transaction[], months: MonthYear[]): MonthlyTotal[] {
    return months.map((mesAno) => {
      const monthTx = this.filterByMonth(transactions, mesAno);
      const receitas = this.totalReceitas(monthTx);
      const despesas = this.totalDespesas(monthTx);
      const saldo = receitas.subtractAllowNegative(despesas);
      return { mesAno, receitas, despesas, saldo };
    });
  }

  totalEssenciais(
    transactions: Transaction[],
    essencialCategoryIds: Set<string>,
  ): Money {
    return transactions
      .filter((t) => t.isDespesa() && essencialCategoryIds.has(t.categoriaId))
      .reduce((total, t) => total.add(t.valor), Money.zero());
  }

  totalSuperfluos(
    transactions: Transaction[],
    essencialCategoryIds: Set<string>,
  ): Money {
    return transactions
      .filter((t) => t.isDespesa() && !essencialCategoryIds.has(t.categoriaId))
      .reduce((total, t) => total.add(t.valor), Money.zero());
  }
}

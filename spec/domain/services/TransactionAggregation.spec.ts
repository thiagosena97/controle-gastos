import { TransactionAggregationService } from '../../../src/domain/services/TransactionAggregationService';
import { fixtures } from '../__fixtures__';

describe('TransactionAggregationService', () => {
  const service = new TransactionAggregationService();

  it('should calculate total receitas', () => {
    const txs = [fixtures.receita(), fixtures.transaction()];
    const total = service.totalReceitas(txs);
    expect(total.value).toBe(100000); // R$1000
  });

  it('should calculate total despesas', () => {
    const txs = [fixtures.receita(), fixtures.transaction()];
    const total = service.totalDespesas(txs);
    expect(total.value).toBe(10000); // R$100
  });

  it('should calculate saldo', () => {
    const txs = [fixtures.receita(), fixtures.transaction()];
    const saldo = service.saldo(txs);
    expect(saldo.value).toBe(90000); // R$1000 - R$100 = R$900
  });

  it('should group by category', () => {
    const txs = [
      fixtures.transaction({ categoriaId: 'cat-1' }),
      fixtures.transaction({ categoriaId: 'cat-1', id: 'tx-3' }),
      fixtures.transaction({ categoriaId: 'cat-2', id: 'tx-4' }),
    ];
    const grouped = service.totalByCategory(txs);
    expect(grouped).toHaveLength(2);
    expect(grouped[0].categoriaId).toBe('cat-1');
    expect(grouped[0].count).toBe(2);
  });

  it('should filter by month', () => {
    const txs = [
      fixtures.transaction({ data: new Date(2025, 0, 15) }), // Jan
      fixtures.transaction({ data: new Date(2025, 1, 15), id: 'tx-5' }), // Feb
    ];
    const filtered = service.filterByMonth(txs, fixtures.monthYear.jan2025());
    expect(filtered).toHaveLength(1);
  });
});

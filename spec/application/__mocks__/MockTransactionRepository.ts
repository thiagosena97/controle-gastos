import { Transaction } from '../../../src/domain/entities/Transaction';
import { MonthYear } from '../../../src/domain/value-objects/MonthYear';
import { ITransactionRepository } from '../../../src/application/ports/out/ITransactionRepository';

export class MockTransactionRepository implements ITransactionRepository {
  private transactions: Transaction[] = [];

  async findById(id: string): Promise<Transaction | null> {
    return this.transactions.find((t) => t.id === id) || null;
  }

  async findByUserId(userId: string, mesAno?: MonthYear): Promise<Transaction[]> {
    let result = this.transactions.filter((t) => t.userId === userId);
    if (mesAno) {
      result = result.filter((t) => {
        const m = t.data.getMonth() + 1;
        const y = t.data.getFullYear();
        return m === mesAno.month && y === mesAno.year;
      });
    }
    return result;
  }

  async findByCategory(userId: string, categoriaId: string, mesAno?: MonthYear): Promise<Transaction[]> {
    let result = this.transactions.filter((t) => t.userId === userId && t.categoriaId === categoriaId);
    if (mesAno) {
      result = result.filter((t) => {
        const m = t.data.getMonth() + 1;
        const y = t.data.getFullYear();
        return m === mesAno.month && y === mesAno.year;
      });
    }
    return result;
  }

  async search(userId: string, query: string): Promise<Transaction[]> {
    const lower = query.toLowerCase();
    return this.transactions.filter(
      (t) => t.userId === userId && t.descricao.toLowerCase().includes(lower),
    );
  }

  async save(transaction: Transaction): Promise<void> {
    this.transactions.push(transaction);
  }

  async update(transaction: Transaction): Promise<void> {
    const index = this.transactions.findIndex((t) => t.id === transaction.id);
    if (index >= 0) this.transactions[index] = transaction;
  }

  async delete(id: string): Promise<void> {
    this.transactions = this.transactions.filter((t) => t.id !== id);
  }

  // Test helpers
  seed(transactions: Transaction[]): void {
    this.transactions = [...transactions];
  }

  getAll(): Transaction[] {
    return [...this.transactions];
  }

  clear(): void {
    this.transactions = [];
  }
}

import { Transaction } from '../../../domain/entities/Transaction';
import { MonthYear } from '../../../domain/value-objects/MonthYear';

export interface ITransactionRepository {
  findById(id: string): Promise<Transaction | null>;
  findByUserId(userId: string, mesAno?: MonthYear): Promise<Transaction[]>;
  findByCategory(userId: string, categoriaId: string, mesAno?: MonthYear): Promise<Transaction[]>;
  search(userId: string, query: string): Promise<Transaction[]>;
  save(transaction: Transaction): Promise<void>;
  update(transaction: Transaction): Promise<void>;
  delete(id: string): Promise<void>;
}

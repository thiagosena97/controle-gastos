import { Budget } from '../../../domain/entities/Budget';
import { MonthYear } from '../../../domain/value-objects/MonthYear';

export interface IBudgetRepository {
  findById(id: string): Promise<Budget | null>;
  findByUserId(userId: string, mesAno?: MonthYear): Promise<Budget[]>;
  findByCategory(userId: string, categoriaId: string, mesAno: MonthYear): Promise<Budget | null>;
  save(budget: Budget): Promise<void>;
  update(budget: Budget): Promise<void>;
  delete(id: string): Promise<void>;
}

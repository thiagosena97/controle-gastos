import { Budget } from '../../../src/domain/entities/Budget';
import { MonthYear } from '../../../src/domain/value-objects/MonthYear';
import { IBudgetRepository } from '../../../src/application/ports/out/IBudgetRepository';

export class MockBudgetRepository implements IBudgetRepository {
  private budgets: Budget[] = [];

  async findById(id: string): Promise<Budget | null> {
    return this.budgets.find((b) => b.id === id) || null;
  }

  async findByUserId(userId: string, mesAno?: MonthYear): Promise<Budget[]> {
    let result = this.budgets.filter((b) => b.userId === userId);
    if (mesAno) {
      result = result.filter((b) => b.mesAno.equals(mesAno));
    }
    return result;
  }

  async findByCategory(userId: string, categoriaId: string, mesAno: MonthYear): Promise<Budget | null> {
    return this.budgets.find(
      (b) => b.userId === userId && b.categoriaId === categoriaId && b.mesAno.equals(mesAno),
    ) || null;
  }

  async save(budget: Budget): Promise<void> {
    this.budgets.push(budget);
  }

  async update(budget: Budget): Promise<void> {
    const index = this.budgets.findIndex((b) => b.id === budget.id);
    if (index >= 0) this.budgets[index] = budget;
  }

  async delete(id: string): Promise<void> {
    this.budgets = this.budgets.filter((b) => b.id !== id);
  }

  seed(budgets: Budget[]): void {
    this.budgets = [...budgets];
  }

  clear(): void {
    this.budgets = [];
  }
}

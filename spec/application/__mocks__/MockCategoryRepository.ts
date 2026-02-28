import { Category } from '../../../src/domain/entities/Category';
import { ICategoryRepository } from '../../../src/application/ports/out/ICategoryRepository';

export class MockCategoryRepository implements ICategoryRepository {
  private categories: Category[] = [];

  async findById(id: string): Promise<Category | null> {
    return this.categories.find((c) => c.id === id) || null;
  }

  async findByUserId(userId: string): Promise<Category[]> {
    return this.categories.filter((c) => c.userId === userId);
  }

  async save(category: Category): Promise<void> {
    this.categories.push(category);
  }

  async update(category: Category): Promise<void> {
    const index = this.categories.findIndex((c) => c.id === category.id);
    if (index >= 0) this.categories[index] = category;
  }

  async delete(id: string): Promise<void> {
    this.categories = this.categories.filter((c) => c.id !== id);
  }

  seed(categories: Category[]): void {
    this.categories = [...categories];
  }

  clear(): void {
    this.categories = [];
  }
}

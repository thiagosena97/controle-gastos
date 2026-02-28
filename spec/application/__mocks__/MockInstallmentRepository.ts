import { Installment } from '../../../src/domain/entities/Installment';
import { IInstallmentRepository } from '../../../src/application/ports/out/IInstallmentRepository';

export class MockInstallmentRepository implements IInstallmentRepository {
  private installments: Installment[] = [];

  async findById(id: string): Promise<Installment | null> {
    return this.installments.find((i) => i.id === id) || null;
  }

  async findByUserId(userId: string): Promise<Installment[]> {
    return this.installments.filter((i) => i.userId === userId);
  }

  async save(installment: Installment): Promise<void> {
    this.installments.push(installment);
  }

  async delete(id: string): Promise<void> {
    this.installments = this.installments.filter((i) => i.id !== id);
  }

  seed(installments: Installment[]): void {
    this.installments = [...installments];
  }

  clear(): void {
    this.installments = [];
  }
}

import { Installment } from '../../../domain/entities/Installment';

export interface IInstallmentRepository {
  findById(id: string): Promise<Installment | null>;
  findByUserId(userId: string): Promise<Installment[]>;
  save(installment: Installment): Promise<void>;
  delete(id: string): Promise<void>;
}

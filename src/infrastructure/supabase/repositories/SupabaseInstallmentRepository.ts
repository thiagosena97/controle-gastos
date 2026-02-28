import { SupabaseClient } from '@supabase/supabase-js';
import { IInstallmentRepository } from '../../../application/ports/out/IInstallmentRepository';
import { Installment } from '../../../domain/entities/Installment';
import { Money } from '../../../domain/value-objects/Money';
import { Percentage } from '../../../domain/value-objects/Percentage';
import { InterestType } from '../../../domain/value-objects/InterestType';
import { AmortizationModel } from '../../../domain/value-objects/AmortizationModel';

function rowToEntity(row: any): Installment {
  const valorTotal = Money.create(row.valor_total_centavos);
  const taxaJuros = Percentage.create(row.taxa_juros_ponto_base);
  const tipoJuros = InterestType.fromString(row.tipo_juros);
  const modelo = AmortizationModel.fromString(row.modelo_amortizacao);

  if (!valorTotal.ok || !taxaJuros.ok || !tipoJuros || !modelo) {
    throw new Error(`Invalid installment data: ${row.id}`);
  }

  return new Installment({
    id: row.id,
    userId: row.user_id,
    descricao: row.descricao,
    valorTotal: valorTotal.value,
    numeroParcelas: row.numero_parcelas,
    taxaJuros: taxaJuros.value,
    tipoJuros,
    modeloAmortizacao: modelo,
    createdAt: new Date(row.created_at),
  });
}

export class SupabaseInstallmentRepository implements IInstallmentRepository {
  constructor(private readonly client: SupabaseClient) {}

  async findById(id: string): Promise<Installment | null> {
    const { data, error } = await this.client.from('installments').select('*').eq('id', id).single();
    if (error || !data) return null;
    return rowToEntity(data);
  }

  async findByUserId(userId: string): Promise<Installment[]> {
    const { data, error } = await this.client.from('installments').select('*').eq('user_id', userId).order('created_at', { ascending: false });
    if (error || !data) return [];
    return data.map(rowToEntity);
  }

  async save(installment: Installment): Promise<void> {
    const { error } = await this.client.from('installments').insert({
      id: installment.id,
      user_id: installment.userId,
      descricao: installment.descricao,
      valor_total_centavos: installment.valorTotal.value,
      numero_parcelas: installment.numeroParcelas,
      taxa_juros_ponto_base: installment.taxaJuros.value,
      tipo_juros: installment.tipoJuros.value,
      modelo_amortizacao: installment.modeloAmortizacao.value,
    });
    if (error) throw new Error(error.message);
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.client.from('installments').delete().eq('id', id);
    if (error) throw new Error(error.message);
  }
}

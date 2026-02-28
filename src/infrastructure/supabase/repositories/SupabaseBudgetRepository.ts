import { SupabaseClient } from '@supabase/supabase-js';
import { IBudgetRepository } from '../../../application/ports/out/IBudgetRepository';
import { Budget } from '../../../domain/entities/Budget';
import { Money } from '../../../domain/value-objects/Money';
import { MonthYear } from '../../../domain/value-objects/MonthYear';

function rowToEntity(row: any): Budget {
  const limite = Money.create(row.limite_centavos);
  const mesAno = MonthYear.create(row.mes, row.ano);
  if (!limite.ok || !mesAno.ok) throw new Error(`Invalid budget data: ${row.id}`);

  return new Budget({
    id: row.id,
    userId: row.user_id,
    categoriaId: row.categoria_id,
    limite: limite.value,
    mesAno: mesAno.value,
    createdAt: new Date(row.created_at),
  });
}

export class SupabaseBudgetRepository implements IBudgetRepository {
  constructor(private readonly client: SupabaseClient) {}

  async findById(id: string): Promise<Budget | null> {
    const { data, error } = await this.client.from('budgets').select('*').eq('id', id).single();
    if (error || !data) return null;
    return rowToEntity(data);
  }

  async findByUserId(userId: string, mesAno?: MonthYear): Promise<Budget[]> {
    let query = this.client.from('budgets').select('*').eq('user_id', userId);
    if (mesAno) {
      query = query.eq('mes', mesAno.month).eq('ano', mesAno.year);
    }
    const { data, error } = await query;
    if (error || !data) return [];
    return data.map(rowToEntity);
  }

  async findByCategory(userId: string, categoriaId: string, mesAno: MonthYear): Promise<Budget | null> {
    const { data, error } = await this.client.from('budgets').select('*')
      .eq('user_id', userId)
      .eq('categoria_id', categoriaId)
      .eq('mes', mesAno.month)
      .eq('ano', mesAno.year)
      .single();
    if (error || !data) return null;
    return rowToEntity(data);
  }

  async save(budget: Budget): Promise<void> {
    const { error } = await this.client.from('budgets').insert({
      id: budget.id,
      user_id: budget.userId,
      categoria_id: budget.categoriaId,
      limite_centavos: budget.limite.value,
      mes: budget.mesAno.month,
      ano: budget.mesAno.year,
    });
    if (error) throw new Error(error.message);
  }

  async update(budget: Budget): Promise<void> {
    const { error } = await this.client.from('budgets').update({
      limite_centavos: budget.limite.value,
    }).eq('id', budget.id);
    if (error) throw new Error(error.message);
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.client.from('budgets').delete().eq('id', id);
    if (error) throw new Error(error.message);
  }
}

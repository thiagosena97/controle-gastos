import { SupabaseClient } from '@supabase/supabase-js';
import { ITransactionRepository } from '../../../application/ports/out/ITransactionRepository';
import { Transaction } from '../../../domain/entities/Transaction';
import { Money } from '../../../domain/value-objects/Money';
import { TransactionType } from '../../../domain/value-objects/TransactionType';
import { MonthYear } from '../../../domain/value-objects/MonthYear';

function rowToEntity(row: any): Transaction {
  const tipo = TransactionType.fromString(row.tipo);
  const money = Money.create(row.valor_centavos);
  if (!tipo || !money.ok) throw new Error(`Invalid transaction data: ${row.id}`);

  return new Transaction({
    id: row.id,
    userId: row.user_id,
    tipo,
    valor: money.value,
    categoriaId: row.categoria_id,
    subcategoria: row.subcategoria || undefined,
    data: new Date(row.data),
    recorrente: row.recorrente,
    descricao: row.descricao,
    createdAt: new Date(row.created_at),
  });
}

export class SupabaseTransactionRepository implements ITransactionRepository {
  constructor(private readonly client: SupabaseClient) {}

  async findById(id: string): Promise<Transaction | null> {
    const { data, error } = await this.client
      .from('transactions')
      .select('*')
      .eq('id', id)
      .single();
    if (error || !data) return null;
    return rowToEntity(data);
  }

  async findByUserId(userId: string, mesAno?: MonthYear): Promise<Transaction[]> {
    let query = this.client.from('transactions').select('*').eq('user_id', userId);
    if (mesAno) {
      const start = mesAno.startDate.toISOString();
      const end = mesAno.endDate.toISOString();
      query = query.gte('data', start).lte('data', end);
    }
    query = query.order('data', { ascending: false });
    const { data, error } = await query;
    if (error || !data) return [];
    return data.map(rowToEntity);
  }

  async findByCategory(userId: string, categoriaId: string, mesAno?: MonthYear): Promise<Transaction[]> {
    let query = this.client.from('transactions').select('*')
      .eq('user_id', userId)
      .eq('categoria_id', categoriaId);
    if (mesAno) {
      const start = mesAno.startDate.toISOString();
      const end = mesAno.endDate.toISOString();
      query = query.gte('data', start).lte('data', end);
    }
    query = query.order('data', { ascending: false });
    const { data, error } = await query;
    if (error || !data) return [];
    return data.map(rowToEntity);
  }

  async search(userId: string, queryStr: string): Promise<Transaction[]> {
    const { data, error } = await this.client
      .from('transactions')
      .select('*')
      .eq('user_id', userId)
      .ilike('descricao', `%${queryStr}%`)
      .order('data', { ascending: false });
    if (error || !data) return [];
    return data.map(rowToEntity);
  }

  async save(transaction: Transaction): Promise<void> {
    const { error } = await this.client.from('transactions').insert({
      id: transaction.id,
      user_id: transaction.userId,
      tipo: transaction.tipo.value,
      valor_centavos: transaction.valor.value,
      categoria_id: transaction.categoriaId,
      subcategoria: transaction.subcategoria || null,
      data: transaction.data.toISOString(),
      recorrente: transaction.recorrente,
      descricao: transaction.descricao,
    });
    if (error) throw new Error(error.message);
  }

  async update(transaction: Transaction): Promise<void> {
    const { error } = await this.client.from('transactions').update({
      tipo: transaction.tipo.value,
      valor_centavos: transaction.valor.value,
      categoria_id: transaction.categoriaId,
      subcategoria: transaction.subcategoria || null,
      data: transaction.data.toISOString(),
      recorrente: transaction.recorrente,
      descricao: transaction.descricao,
    }).eq('id', transaction.id);
    if (error) throw new Error(error.message);
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.client.from('transactions').delete().eq('id', id);
    if (error) throw new Error(error.message);
  }
}

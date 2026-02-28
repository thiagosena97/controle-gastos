import { SupabaseClient } from '@supabase/supabase-js';
import { ICategoryRepository } from '../../../application/ports/out/ICategoryRepository';
import { Category } from '../../../domain/entities/Category';
import { Color } from '../../../domain/value-objects/Color';

function rowToEntity(row: any): Category {
  const cor = Color.create(row.cor);
  if (!cor.ok) throw new Error(`Invalid category color: ${row.id}`);

  return new Category({
    id: row.id,
    userId: row.user_id,
    nome: row.nome,
    cor: cor.value,
    icone: row.icone || undefined,
    essencial: row.essencial,
    createdAt: new Date(row.created_at),
  });
}

export class SupabaseCategoryRepository implements ICategoryRepository {
  constructor(private readonly client: SupabaseClient) {}

  async findById(id: string): Promise<Category | null> {
    const { data, error } = await this.client.from('categories').select('*').eq('id', id).single();
    if (error || !data) return null;
    return rowToEntity(data);
  }

  async findByUserId(userId: string): Promise<Category[]> {
    const { data, error } = await this.client.from('categories').select('*').eq('user_id', userId).order('nome');
    if (error || !data) return [];
    return data.map(rowToEntity);
  }

  async save(category: Category): Promise<void> {
    const { error } = await this.client.from('categories').insert({
      id: category.id,
      user_id: category.userId,
      nome: category.nome,
      cor: category.cor.value,
      icone: category.icone || null,
      essencial: category.essencial,
    });
    if (error) throw new Error(error.message);
  }

  async update(category: Category): Promise<void> {
    const { error } = await this.client.from('categories').update({
      nome: category.nome,
      cor: category.cor.value,
      icone: category.icone || null,
      essencial: category.essencial,
    }).eq('id', category.id);
    if (error) throw new Error(error.message);
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.client.from('categories').delete().eq('id', id);
    if (error) throw new Error(error.message);
  }
}

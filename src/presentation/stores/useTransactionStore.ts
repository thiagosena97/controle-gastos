import { create } from 'zustand';
import { container } from '../../shared/di/Container';
import { TOKENS } from '../../shared/di/tokens';
import { ICreateTransactionUseCase } from '../../application/ports/in/ICreateTransactionUseCase';
import { IUpdateTransactionUseCase } from '../../application/ports/in/IUpdateTransactionUseCase';
import { IDeleteTransactionUseCase } from '../../application/ports/in/IDeleteTransactionUseCase';
import { IListTransactionsUseCase } from '../../application/ports/in/IListTransactionsUseCase';
import { ISearchTransactionsUseCase } from '../../application/ports/in/ISearchTransactionsUseCase';
import { TransactionDTO, CreateTransactionDTO, UpdateTransactionDTO } from '../../application/dto';

interface TransactionState {
  transactions: TransactionDTO[];
  isLoading: boolean;
  error: string | null;
  load: (userId: string, mes?: number, ano?: number) => Promise<void>;
  create: (dto: CreateTransactionDTO) => Promise<boolean>;
  update: (dto: UpdateTransactionDTO) => Promise<boolean>;
  remove: (id: string) => Promise<boolean>;
  search: (userId: string, query: string) => Promise<void>;
  clearError: () => void;
}

export const useTransactionStore = create<TransactionState>((set) => ({
  transactions: [],
  isLoading: false,
  error: null,

  load: async (userId, mes, ano) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<IListTransactionsUseCase>(TOKENS.ListTransactionsUseCase);
      const result = await useCase.execute({ userId, mes, ano });
      if (result.ok) set({ transactions: result.value, isLoading: false });
      else set({ error: result.error.message, isLoading: false });
    } catch {
      set({ error: 'Erro ao carregar transações', isLoading: false });
    }
  },

  create: async (dto) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<ICreateTransactionUseCase>(TOKENS.CreateTransactionUseCase);
      const result = await useCase.execute(dto);
      if (result.ok) {
        set((state) => ({ transactions: [result.value, ...state.transactions], isLoading: false }));
        return true;
      }
      set({ error: result.error.message, isLoading: false });
      return false;
    } catch {
      set({ error: 'Erro ao criar transação', isLoading: false });
      return false;
    }
  },

  update: async (dto) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<IUpdateTransactionUseCase>(TOKENS.UpdateTransactionUseCase);
      const result = await useCase.execute(dto);
      if (result.ok) {
        set((state) => ({
          transactions: state.transactions.map((t) => (t.id === dto.id ? result.value : t)),
          isLoading: false,
        }));
        return true;
      }
      set({ error: result.error.message, isLoading: false });
      return false;
    } catch {
      set({ error: 'Erro ao atualizar transação', isLoading: false });
      return false;
    }
  },

  remove: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<IDeleteTransactionUseCase>(TOKENS.DeleteTransactionUseCase);
      const result = await useCase.execute(id);
      if (result.ok) {
        set((state) => ({ transactions: state.transactions.filter((t) => t.id !== id), isLoading: false }));
        return true;
      }
      set({ error: result.error.message, isLoading: false });
      return false;
    } catch {
      set({ error: 'Erro ao excluir transação', isLoading: false });
      return false;
    }
  },

  search: async (userId, query) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<ISearchTransactionsUseCase>(TOKENS.SearchTransactionsUseCase);
      const result = await useCase.execute({ userId, query });
      if (result.ok) set({ transactions: result.value, isLoading: false });
      else set({ error: result.error.message, isLoading: false });
    } catch {
      set({ error: 'Erro ao buscar transações', isLoading: false });
    }
  },

  clearError: () => set({ error: null }),
}));

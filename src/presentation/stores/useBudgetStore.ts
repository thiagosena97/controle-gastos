import { create } from 'zustand';
import { container } from '../../shared/di/Container';
import { TOKENS } from '../../shared/di/tokens';
import { ICreateBudgetUseCase } from '../../application/ports/in/ICreateBudgetUseCase';
import { IUpdateBudgetUseCase } from '../../application/ports/in/IUpdateBudgetUseCase';
import { IListBudgetsUseCase } from '../../application/ports/in/IListBudgetsUseCase';
import { ICheckBudgetAlertsUseCase } from '../../application/ports/in/ICheckBudgetAlertsUseCase';
import { BudgetDTO, CreateBudgetDTO, UpdateBudgetDTO, BudgetAlertDTO } from '../../application/dto';

interface BudgetState {
  budgets: BudgetDTO[];
  alerts: BudgetAlertDTO[];
  isLoading: boolean;
  error: string | null;
  load: (userId: string, mes?: number, ano?: number) => Promise<void>;
  create: (dto: CreateBudgetDTO) => Promise<boolean>;
  update: (dto: UpdateBudgetDTO) => Promise<boolean>;
  checkAlerts: (userId: string, mes: number, ano: number) => Promise<void>;
  clearError: () => void;
}

export const useBudgetStore = create<BudgetState>((set) => ({
  budgets: [],
  alerts: [],
  isLoading: false,
  error: null,

  load: async (userId, mes, ano) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<IListBudgetsUseCase>(TOKENS.ListBudgetsUseCase);
      const result = await useCase.execute({ userId, mes, ano });
      if (result.ok) set({ budgets: result.value, isLoading: false });
      else set({ error: result.error.message, isLoading: false });
    } catch {
      set({ error: 'Erro ao carregar orçamentos', isLoading: false });
    }
  },

  create: async (dto) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<ICreateBudgetUseCase>(TOKENS.CreateBudgetUseCase);
      const result = await useCase.execute(dto);
      if (result.ok) {
        set((state) => ({ budgets: [...state.budgets, result.value], isLoading: false }));
        return true;
      }
      set({ error: result.error.message, isLoading: false });
      return false;
    } catch {
      set({ error: 'Erro ao criar orçamento', isLoading: false });
      return false;
    }
  },

  update: async (dto) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<IUpdateBudgetUseCase>(TOKENS.UpdateBudgetUseCase);
      const result = await useCase.execute(dto);
      if (result.ok) {
        set((state) => ({
          budgets: state.budgets.map((b) => (b.id === dto.id ? result.value : b)),
          isLoading: false,
        }));
        return true;
      }
      set({ error: result.error.message, isLoading: false });
      return false;
    } catch {
      set({ error: 'Erro ao atualizar orçamento', isLoading: false });
      return false;
    }
  },

  checkAlerts: async (userId, mes, ano) => {
    try {
      const useCase = container.get<ICheckBudgetAlertsUseCase>(TOKENS.CheckBudgetAlertsUseCase);
      const result = await useCase.execute(userId, mes, ano);
      if (result.ok) set({ alerts: result.value });
    } catch {}
  },

  clearError: () => set({ error: null }),
}));

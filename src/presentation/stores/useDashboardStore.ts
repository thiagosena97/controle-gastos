import { create } from 'zustand';
import { container } from '../../shared/di/Container';
import { TOKENS } from '../../shared/di/tokens';
import { IGetDashboardUseCase } from '../../application/ports/in/IGetDashboardUseCase';
import { DashboardDTO } from '../../application/dto';

interface DashboardState {
  dashboard: DashboardDTO | null;
  isLoading: boolean;
  error: string | null;
  load: (userId: string, mes: number, ano: number) => Promise<void>;
  clearError: () => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  dashboard: null,
  isLoading: false,
  error: null,

  load: async (userId, mes, ano) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<IGetDashboardUseCase>(TOKENS.GetDashboardUseCase);
      const result = await useCase.execute(userId, mes, ano);
      if (result.ok) set({ dashboard: result.value, isLoading: false });
      else set({ error: result.error.message, isLoading: false });
    } catch {
      set({ error: 'Erro ao carregar dashboard', isLoading: false });
    }
  },

  clearError: () => set({ error: null }),
}));

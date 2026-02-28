import { create } from 'zustand';
import { container } from '../../shared/di/Container';
import { TOKENS } from '../../shared/di/tokens';
import { IGetForecastUseCase } from '../../application/ports/in/IGetForecastUseCase';
import { ForecastDTO } from '../../application/dto';

interface ForecastState {
  forecast: ForecastDTO | null;
  isLoading: boolean;
  error: string | null;
  load: (userId: string) => Promise<void>;
  clearError: () => void;
}

export const useForecastStore = create<ForecastState>((set) => ({
  forecast: null,
  isLoading: false,
  error: null,

  load: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<IGetForecastUseCase>(TOKENS.GetForecastUseCase);
      const result = await useCase.execute(userId);
      if (result.ok) set({ forecast: result.value, isLoading: false });
      else set({ error: result.error.message, isLoading: false });
    } catch {
      set({ error: 'Erro ao gerar previsão', isLoading: false });
    }
  },

  clearError: () => set({ error: null }),
}));

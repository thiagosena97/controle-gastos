import { create } from 'zustand';
import { container } from '../../shared/di/Container';
import { TOKENS } from '../../shared/di/tokens';
import { ICreateInstallmentUseCase } from '../../application/ports/in/ICreateInstallmentUseCase';
import { IDeleteInstallmentUseCase } from '../../application/ports/in/IDeleteInstallmentUseCase';
import { IListInstallmentsUseCase } from '../../application/ports/in/IListInstallmentsUseCase';
import { ISimulateInstallmentUseCase } from '../../application/ports/in/ISimulateInstallmentUseCase';
import { IGetAmortizationTableUseCase } from '../../application/ports/in/IGetAmortizationTableUseCase';
import { InstallmentDTO, CreateInstallmentDTO, SimulationResultDTO } from '../../application/dto';

interface InstallmentState {
  installments: InstallmentDTO[];
  simulation: SimulationResultDTO | null;
  isLoading: boolean;
  error: string | null;
  load: (userId: string) => Promise<void>;
  create: (dto: CreateInstallmentDTO) => Promise<boolean>;
  remove: (id: string) => Promise<boolean>;
  simulate: (dto: CreateInstallmentDTO) => Promise<void>;
  getAmortizationTable: (id: string) => Promise<void>;
  clearSimulation: () => void;
  clearError: () => void;
}

export const useInstallmentStore = create<InstallmentState>((set) => ({
  installments: [],
  simulation: null,
  isLoading: false,
  error: null,

  load: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<IListInstallmentsUseCase>(TOKENS.ListInstallmentsUseCase);
      const result = await useCase.execute(userId);
      if (result.ok) set({ installments: result.value, isLoading: false });
      else set({ error: result.error.message, isLoading: false });
    } catch {
      set({ error: 'Erro ao carregar parcelamentos', isLoading: false });
    }
  },

  create: async (dto) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<ICreateInstallmentUseCase>(TOKENS.CreateInstallmentUseCase);
      const result = await useCase.execute(dto);
      if (result.ok) {
        set((state) => ({ installments: [result.value, ...state.installments], isLoading: false }));
        return true;
      }
      set({ error: result.error.message, isLoading: false });
      return false;
    } catch {
      set({ error: 'Erro ao criar parcelamento', isLoading: false });
      return false;
    }
  },

  remove: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<IDeleteInstallmentUseCase>(TOKENS.DeleteInstallmentUseCase);
      const result = await useCase.execute(id);
      if (result.ok) {
        set((state) => ({ installments: state.installments.filter((i) => i.id !== id), isLoading: false }));
        return true;
      }
      set({ error: result.error.message, isLoading: false });
      return false;
    } catch {
      set({ error: 'Erro ao excluir parcelamento', isLoading: false });
      return false;
    }
  },

  simulate: async (dto) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<ISimulateInstallmentUseCase>(TOKENS.SimulateInstallmentUseCase);
      const result = await useCase.execute(dto);
      if (result.ok) set({ simulation: result.value, isLoading: false });
      else set({ error: result.error.message, isLoading: false });
    } catch {
      set({ error: 'Erro ao simular parcelamento', isLoading: false });
    }
  },

  getAmortizationTable: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<IGetAmortizationTableUseCase>(TOKENS.GetAmortizationTableUseCase);
      const result = await useCase.execute(id);
      if (result.ok) set({ simulation: result.value, isLoading: false });
      else set({ error: result.error.message, isLoading: false });
    } catch {
      set({ error: 'Erro ao carregar tabela', isLoading: false });
    }
  },

  clearSimulation: () => set({ simulation: null }),
  clearError: () => set({ error: null }),
}));

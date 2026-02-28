import { create } from 'zustand';
import { container } from '../../shared/di/Container';
import { TOKENS } from '../../shared/di/tokens';
import { ILoginUseCase } from '../../application/ports/in/ILoginUseCase';
import { IRegisterUseCase } from '../../application/ports/in/IRegisterUseCase';
import { ILogoutUseCase } from '../../application/ports/in/ILogoutUseCase';
import { IGetCurrentUserUseCase } from '../../application/ports/in/IGetCurrentUserUseCase';
import { UserDTO } from '../../application/dto';

interface AuthState {
  user: UserDTO | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: false,
  error: null,
  isAuthenticated: false,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<ILoginUseCase>(TOKENS.LoginUseCase);
      const result = await useCase.execute({ email, password });
      if (result.ok) {
        set({ user: result.value, isAuthenticated: true, isLoading: false });
        return true;
      }
      set({ error: result.error.message, isLoading: false });
      return false;
    } catch (e) {
      set({ error: 'Erro ao fazer login', isLoading: false });
      return false;
    }
  },

  register: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<IRegisterUseCase>(TOKENS.RegisterUseCase);
      const result = await useCase.execute({ email, password });
      if (result.ok) {
        set({ user: result.value, isAuthenticated: true, isLoading: false });
        return true;
      }
      set({ error: result.error.message, isLoading: false });
      return false;
    } catch (e) {
      set({ error: 'Erro ao cadastrar', isLoading: false });
      return false;
    }
  },

  logout: async () => {
    try {
      const useCase = container.get<ILogoutUseCase>(TOKENS.LogoutUseCase);
      await useCase.execute();
    } finally {
      set({ user: null, isAuthenticated: false });
    }
  },

  checkAuth: async () => {
    set({ isLoading: true });
    try {
      const useCase = container.get<IGetCurrentUserUseCase>(TOKENS.GetCurrentUserUseCase);
      const result = await useCase.execute();
      if (result.ok && result.value) {
        set({ user: result.value, isAuthenticated: true, isLoading: false });
      } else {
        set({ user: null, isAuthenticated: false, isLoading: false });
      }
    } catch {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  clearError: () => set({ error: null }),
}));

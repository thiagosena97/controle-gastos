import { create } from 'zustand';
import { container } from '../../shared/di/Container';
import { TOKENS } from '../../shared/di/tokens';
import { ICreateCategoryUseCase } from '../../application/ports/in/ICreateCategoryUseCase';
import { IUpdateCategoryUseCase } from '../../application/ports/in/IUpdateCategoryUseCase';
import { IDeleteCategoryUseCase } from '../../application/ports/in/IDeleteCategoryUseCase';
import { IListCategoriesUseCase } from '../../application/ports/in/IListCategoriesUseCase';
import { CategoryDTO, CreateCategoryDTO, UpdateCategoryDTO } from '../../application/dto';

interface CategoryState {
  categories: CategoryDTO[];
  isLoading: boolean;
  error: string | null;
  load: (userId: string) => Promise<void>;
  create: (dto: CreateCategoryDTO) => Promise<boolean>;
  update: (dto: UpdateCategoryDTO) => Promise<boolean>;
  remove: (id: string) => Promise<boolean>;
  clearError: () => void;
}

export const useCategoryStore = create<CategoryState>((set) => ({
  categories: [],
  isLoading: false,
  error: null,

  load: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<IListCategoriesUseCase>(TOKENS.ListCategoriesUseCase);
      const result = await useCase.execute(userId);
      if (result.ok) set({ categories: result.value, isLoading: false });
      else set({ error: result.error.message, isLoading: false });
    } catch {
      set({ error: 'Erro ao carregar categorias', isLoading: false });
    }
  },

  create: async (dto) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<ICreateCategoryUseCase>(TOKENS.CreateCategoryUseCase);
      const result = await useCase.execute(dto);
      if (result.ok) {
        set((state) => ({ categories: [...state.categories, result.value], isLoading: false }));
        return true;
      }
      set({ error: result.error.message, isLoading: false });
      return false;
    } catch {
      set({ error: 'Erro ao criar categoria', isLoading: false });
      return false;
    }
  },

  update: async (dto) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<IUpdateCategoryUseCase>(TOKENS.UpdateCategoryUseCase);
      const result = await useCase.execute(dto);
      if (result.ok) {
        set((state) => ({
          categories: state.categories.map((c) => (c.id === dto.id ? result.value : c)),
          isLoading: false,
        }));
        return true;
      }
      set({ error: result.error.message, isLoading: false });
      return false;
    } catch {
      set({ error: 'Erro ao atualizar categoria', isLoading: false });
      return false;
    }
  },

  remove: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const useCase = container.get<IDeleteCategoryUseCase>(TOKENS.DeleteCategoryUseCase);
      const result = await useCase.execute(id);
      if (result.ok) {
        set((state) => ({ categories: state.categories.filter((c) => c.id !== id), isLoading: false }));
        return true;
      }
      set({ error: result.error.message, isLoading: false });
      return false;
    } catch {
      set({ error: 'Erro ao excluir categoria', isLoading: false });
      return false;
    }
  },

  clearError: () => set({ error: null }),
}));

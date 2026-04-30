import { create } from 'zustand';
import { storageService } from '@/services/storage';

interface ThemeStore {
  theme: 'light' | 'dark';
  isLoading: boolean;

  loadTheme: () => Promise<void>;
  setTheme: (theme: 'light' | 'dark') => Promise<void>;
  toggleTheme: () => Promise<void>;
}

const lightTheme = {
  colors: {
    primary: '#007AFF',
    background: '#FFFFFF',
    surface: '#F5F5F5',
    text: '#000000',
    textSecondary: '#666666',
    border: '#E0E0E0',
    success: '#34C759',
    warning: '#FF9500',
    error: '#FF3B30',
    gold: '#FFD700'
  }
};

const darkTheme = {
  colors: {
    primary: '#0A84FF',
    background: '#000000',
    surface: '#1C1C1E',
    text: '#FFFFFF',
    textSecondary: '#A0A0A0',
    border: '#3A3A3C',
    success: '#30B0C0',
    warning: '#FF9500',
    error: '#FF453A',
    gold: '#FFD700'
  }
};

export const useThemeStore = create<ThemeStore>((set) => ({
  theme: 'light',
  isLoading: false,

  loadTheme: async () => {
    set({ isLoading: true });
    try {
      const theme = await storageService.getTheme();
      set({ theme, isLoading: false });
    } catch (error) {
      console.error('Error loading theme:', error);
      set({ isLoading: false });
    }
  },

  setTheme: async (theme: 'light' | 'dark') => {
    try {
      await storageService.setTheme(theme);
      set({ theme });
    } catch (error) {
      console.error('Error setting theme:', error);
    }
  },

  toggleTheme: async () => {
    set((state) => {
      const newTheme = state.theme === 'light' ? 'dark' : 'light';
      storageService.setTheme(newTheme);
      return { theme: newTheme };
    });
  }
}));

export function useTheme() {
  const { theme } = useThemeStore();
  return theme === 'light' ? lightTheme : darkTheme;
}

export function useThemeStore_() {
  return useThemeStore();
}

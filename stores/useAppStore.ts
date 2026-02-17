import { create } from 'zustand';

type AppTheme = 'light' | 'dark';

type User = {
  id: string;
  name: string;
  email: string;
};

type AppStore = {
  theme: AppTheme;
  user: User | null;
  isOnboarded: boolean;
  toggleTheme: () => void;
  setUser: (user: User | null) => void;
  completeOnboarding: () => void;
};

// Global app store for client-managed state that is not server cache data.
export const useAppStore = create<AppStore>((set) => ({
  theme: 'light',
  user: null,
  isOnboarded: false,
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === 'light' ? 'dark' : 'light',
    })),
  setUser: (user) => set({ user }),
  completeOnboarding: () => set({ isOnboarded: true }),
}));

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      currentUserId: null,
      login: (userId) => set({ currentUserId: userId }),
      logout: () => set({ currentUserId: null }),
    }),
    { name: 'smartterra.auth.v1', version: 1 },
  ),
);

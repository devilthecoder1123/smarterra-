import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { createSeedNetwork } from '@/shared/data/seedNetwork';

export const useNetworkStore = create(
  persist(
    (set) => ({
      published: createSeedNetwork(),
      version: 1,
      setPublished: (published, version) =>
        set((state) => ({ published, version: version ?? state.version })),
    }),
    {
      name: 'smartterra.network.v1',
      version: 1,
      migrate: (persisted) =>
        persisted?.published ? persisted : { published: createSeedNetwork(), version: 1 },
    },
  ),
);

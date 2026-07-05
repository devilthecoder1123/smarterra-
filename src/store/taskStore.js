import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

export const useTaskStore = create(
  persist(
    immer((set, get) => ({
      byEditId: {},

      setTask: (editId, task) =>
        set((state) => {
          state.byEditId[editId] = task;
        }),

      updateTask: (editId, producer) =>
        set((state) => {
          const task = state.byEditId[editId];
          if (task) producer(task);
        }),

      getTask: (editId) => get().byEditId[editId] ?? null,
    })),
    { name: 'smartterra.tasks.v1', version: 1 },
  ),
);

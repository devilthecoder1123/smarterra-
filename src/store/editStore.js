import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

export const useEditStore = create(
  persist(
    immer((set, get) => ({
      byId: {},
      allIds: [],

      addEdit: (edit) =>
        set((state) => {
          state.byId[edit.id] = edit;
          state.allIds.push(edit.id);
        }),

      updateEdit: (editId, producer) =>
        set((state) => {
          const edit = state.byId[editId];
          if (edit) producer(edit);
        }),

      getEditById: (editId) => get().byId[editId] ?? null,
    })),
    { name: 'smartterra.edits.v1', version: 1 },
  ),
);

import { create } from 'zustand';
import { createId } from '@/domain/shared/id';
import { WORKSPACE_MODE, LAYER_VIEW } from '@/features/network-map/workspace.constants';

const initialWorkspace = {
  activeEditId: null,
  selectedElementId: null,
  mode: WORKSPACE_MODE.SELECT,
  connectStartId: null,
  layerView: LAYER_VIEW.PROPOSED,
};

export const useUiStore = create((set) => ({
  ...initialWorkspace,

  setActiveEdit: (editId) =>
    set({
      activeEditId: editId,
      selectedElementId: null,
      mode: WORKSPACE_MODE.SELECT,
      connectStartId: null,
      layerView: editId ? LAYER_VIEW.PROPOSED : LAYER_VIEW.PUBLISHED,
    }),
  selectElement: (selectedElementId) => set({ selectedElementId }),
  setMode: (mode) => set({ mode, connectStartId: null }),
  setConnectStart: (connectStartId) => set({ connectStartId }),
  setLayerView: (layerView) => set({ layerView }),
  resetWorkspace: () => set(initialWorkspace),

  toasts: [],
  pushToast: (toast) => {
    const id = createId('toast');
    set((state) => ({ toasts: [...state.toasts, { id, ...toast }] }));
    return id;
  },
  dismissToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));

export const toast = {
  success: (message) => useUiStore.getState().pushToast({ intent: 'success', message }),
  error: (message) => useUiStore.getState().pushToast({ intent: 'danger', message }),
  info: (message) => useUiStore.getState().pushToast({ intent: 'info', message }),
};

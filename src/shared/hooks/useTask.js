import { useCallback } from 'react';
import { useTaskStore } from '@/store/taskStore';

export function useTask(editId) {
  const selector = useCallback((state) => state.byEditId[editId] ?? null, [editId]);
  return useTaskStore(selector);
}

export const useTasksByEditId = () => useTaskStore((s) => s.byEditId);

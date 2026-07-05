import { useMemo, useCallback } from 'react';
import { useEditStore } from '@/store/editStore';
import { deriveAllEdits } from '@/store/derive';

export function useEdits() {
  const byId = useEditStore((s) => s.byId);
  const allIds = useEditStore((s) => s.allIds);
  return useMemo(() => deriveAllEdits(byId, allIds), [byId, allIds]);
}

export function useEdit(editId) {
  const selector = useCallback((state) => state.byId[editId] ?? null, [editId]);
  return useEditStore(selector);
}

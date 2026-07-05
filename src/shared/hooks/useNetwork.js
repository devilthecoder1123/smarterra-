import { useMemo } from 'react';
import { useNetworkStore } from '@/store/networkStore';
import { applyPatch } from '@/domain/network/network';

export const usePublishedNetwork = () => useNetworkStore((s) => s.published);
export const useNetworkVersion = () => useNetworkStore((s) => s.version);

export function useEditProjection(edit) {
  const published = usePublishedNetwork();
  return useMemo(() => (edit ? applyPatch(published, edit.changes) : published), [published, edit]);
}

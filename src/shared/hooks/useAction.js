import { useCallback } from 'react';
import { toast } from '@/store/uiStore';
import { DomainError } from '@/domain/shared/errors';

export function useAction() {
  return useCallback((fn, { success } = {}) => {
    try {
      const result = fn();
      if (success) toast.success(success);
      return result === undefined ? true : result;
    } catch (error) {
      if (error instanceof DomainError) {
        toast.error(error.message);
      } else {
        console.error(error);
        toast.error('Something went wrong. Please try again.');
      }
      return undefined;
    }
  }, []);
}

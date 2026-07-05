import { useMemo } from 'react';
import { can } from '@/domain/permissions/rbac';
import { useCurrentUser } from '@/shared/hooks/useCurrentUser';

export function usePermissions() {
  const user = useCurrentUser();
  return useMemo(
    () => ({
      user,
      can: (action, edit, task) => can(user, action, edit ? { edit, task } : {}),
    }),
    [user],
  );
}

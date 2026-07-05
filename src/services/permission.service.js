import { can } from '@/domain/permissions/rbac';
import { PermissionError } from '@/domain/shared/errors';
import { getCurrentUser } from '@/services/serviceContext';

export const permissionService = {
  check(action, context = {}) {
    return can(getCurrentUser(), action, context);
  },

  assertCan(action, context = {}) {
    if (!can(getCurrentUser(), action, context)) {
      throw new PermissionError();
    }
  },
};

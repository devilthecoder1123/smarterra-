import { useAuthStore } from '@/store/authStore';
import { getUserById } from '@/shared/data/users';
import { DomainError } from '@/domain/shared/errors';

export const authService = {
  login(userId) {
    if (!getUserById(userId)) {
      throw new DomainError(`Unknown user "${userId}".`);
    }
    useAuthStore.getState().login(userId);
  },

  logout() {
    useAuthStore.getState().logout();
  },
};

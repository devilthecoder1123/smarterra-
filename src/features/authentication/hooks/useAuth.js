import { useCallback } from 'react';
import { authService } from '@/services/auth.service';
import { useCurrentUser } from '@/shared/hooks/useCurrentUser';

export function useAuth() {
  const user = useCurrentUser();

  const login = useCallback((userId) => authService.login(userId), []);
  const logout = useCallback(() => authService.logout(), []);

  return { user, isAuthenticated: Boolean(user), login, logout };
}

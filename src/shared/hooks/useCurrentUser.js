import { useAuthStore } from '@/store/authStore';
import { getUserById } from '@/shared/data/users';

export const useCurrentUser = () => useAuthStore((s) => getUserById(s.currentUserId));

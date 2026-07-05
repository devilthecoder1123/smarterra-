import { useAuthStore } from '@/store/authStore';
import { useNetworkStore } from '@/store/networkStore';
import { useEditStore } from '@/store/editStore';
import { useTaskStore } from '@/store/taskStore';
import { getUserById } from '@/shared/data/users';
import { DomainError } from '@/domain/shared/errors';

export const getCurrentUser = () => getUserById(useAuthStore.getState().currentUserId);

export const requireCurrentUser = () => {
  const user = getCurrentUser();
  if (!user) throw new DomainError('No user is currently signed in.');
  return user;
};

export const requireEdit = (editId) => {
  const edit = useEditStore.getState().byId[editId];
  if (!edit) throw new DomainError(`Edit "${editId}" was not found.`);
  return edit;
};

export const getTask = (editId) => useTaskStore.getState().byEditId[editId] ?? null;

export const getPublishedNetwork = () => useNetworkStore.getState().published;
export const getNetworkVersion = () => useNetworkStore.getState().version;

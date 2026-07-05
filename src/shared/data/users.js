import { ROLE } from '@/shared/constants/roles';

export const SEED_USERS = Object.freeze([
  { id: 'u-admin-1', name: 'Ava Sterling', role: ROLE.ADMIN, title: 'Network Governance Lead' },
  { id: 'u-editor-1', name: 'Ravi Menon', role: ROLE.EDITOR, title: 'Network Engineer' },
  { id: 'u-editor-2', name: 'Lena Fischer', role: ROLE.EDITOR, title: 'Network Engineer' },
  { id: 'u-operator-1', name: 'Diego Alvarez', role: ROLE.OPERATOR, title: 'Field Operator' },
  { id: 'u-operator-2', name: 'Mei Lin', role: ROLE.OPERATOR, title: 'Field Operator' },
]);

export const getUserById = (id) => SEED_USERS.find((user) => user.id === id) ?? null;

export const getUsersByRole = (role) => SEED_USERS.filter((user) => user.role === role);

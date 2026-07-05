export const ROUTES = Object.freeze({
  LOGIN: '/login',
  MAP: '/',
  EDITS: '/edits',
  EDIT_DETAIL: '/edits/:editId',
  TASKS: '/tasks',
  APPROVALS: '/approvals',
});

export const editDetailPath = (editId) => `/edits/${editId}`;

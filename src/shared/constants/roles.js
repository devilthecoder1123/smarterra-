export const ROLE = Object.freeze({
  ADMIN: 'ADMIN',
  EDITOR: 'EDITOR',
  OPERATOR: 'OPERATOR',
});

export const ROLE_LABEL = Object.freeze({
  [ROLE.ADMIN]: 'Admin',
  [ROLE.EDITOR]: 'Editor',
  [ROLE.OPERATOR]: 'Operator',
});

export const ROLE_DESCRIPTION = Object.freeze({
  [ROLE.ADMIN]: 'Reviews pending edits, approves or rejects, and publishes the default network.',
  [ROLE.EDITOR]:
    'Creates and modifies network elements, dispatches field tasks, submits for approval.',
  [ROLE.OPERATOR]:
    'Receives assigned field tasks and records measured or observed values from the field.',
});

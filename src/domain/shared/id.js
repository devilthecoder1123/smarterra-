const randomUuid = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `id-${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;

export const createId = (prefix) => `${prefix}-${randomUuid().slice(0, 8)}`;

const ELEMENT_PREFIX = {
  junction: 'J',
  reservoir: 'R',
  tank: 'T',
  valve: 'V',
  pipe: 'P',
};

export const createElementId = (type) =>
  `${ELEMENT_PREFIX[type] ?? 'E'}-${randomUuid().slice(0, 4)}`;

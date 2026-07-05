import { getElement } from '@/domain/network/network';

// In-place patch operations (safe on a plain object or an Immer draft).
export const upsertInPatch = (changes, element) => {
  changes.upserts[element.id] = element;
  const idx = changes.deletes.indexOf(element.id);
  if (idx !== -1) changes.deletes.splice(idx, 1);
};

export const deleteInPatch = (changes, id, publishedNetwork) => {
  // An element that only ever existed in this edit is just dropped from upserts;
  // only elements present in the published network get recorded as deletes.
  const isNewInThisEdit = changes.upserts[id] && !getElement(publishedNetwork, id);

  if (changes.upserts[id]) delete changes.upserts[id];

  if (isNewInThisEdit) return;
  if (!changes.deletes.includes(id)) changes.deletes.push(id);
};

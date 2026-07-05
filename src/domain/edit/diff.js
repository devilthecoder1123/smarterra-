import { getElement } from '@/domain/network/network';
import { ELEMENT_LABEL } from '@/shared/constants/elementTypes';

export const DIFF_KIND = Object.freeze({
  ADDED: 'added',
  MODIFIED: 'modified',
  REMOVED: 'removed',
});

const IGNORED_FIELDS = new Set(['id', 'type']);

const formatValue = (value) => {
  if (Array.isArray(value)) return JSON.stringify(value);
  return value;
};

const changedFields = (before, after) => {
  const keys = new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})]);
  const fields = [];
  for (const key of keys) {
    if (IGNORED_FIELDS.has(key)) continue;
    const from = before?.[key];
    const to = after?.[key];
    if (JSON.stringify(from) !== JSON.stringify(to)) {
      fields.push({ field: key, before: formatValue(from), after: formatValue(to) });
    }
  }
  return fields;
};

export const computeDiff = (publishedNetwork, changes) => {
  const entries = [];

  for (const id of Object.keys(changes.upserts ?? {})) {
    const after = changes.upserts[id];
    const before = getElement(publishedNetwork, id);
    if (!before) {
      entries.push({
        kind: DIFF_KIND.ADDED,
        elementId: id,
        elementType: after.type,
        elementLabel: ELEMENT_LABEL[after.type],
        after,
        fields: changedFields({}, after),
      });
    } else {
      const fields = changedFields(before, after);
      if (fields.length > 0) {
        entries.push({
          kind: DIFF_KIND.MODIFIED,
          elementId: id,
          elementType: after.type,
          elementLabel: ELEMENT_LABEL[after.type],
          before,
          after,
          fields,
        });
      }
    }
  }

  for (const id of changes.deletes ?? []) {
    const before = getElement(publishedNetwork, id);
    if (before) {
      entries.push({
        kind: DIFF_KIND.REMOVED,
        elementId: id,
        elementType: before.type,
        elementLabel: ELEMENT_LABEL[before.type],
        before,
        fields: [],
      });
    }
  }

  return entries;
};

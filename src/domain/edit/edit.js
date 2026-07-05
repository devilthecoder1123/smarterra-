import { createId } from '@/domain/shared/id';
import { EDIT_STATUS, EDITABLE_EDIT_STATUSES } from '@/shared/constants/editStatus';

export const createEdit = ({ authorId, title, description = '', baseVersion, timestamp }) => ({
  id: createId('edit'),
  title,
  description,
  authorId,
  status: EDIT_STATUS.DRAFT,
  changes: { upserts: {}, deletes: [] },
  thread: [],
  audit: [],
  rejectionReason: null,
  baseVersion,
  createdAt: timestamp,
  updatedAt: timestamp,
});

export const isEditable = (edit) => EDITABLE_EDIT_STATUSES.includes(edit.status);

export const changeCount = (edit) =>
  Object.keys(edit.changes.upserts).length + edit.changes.deletes.length;

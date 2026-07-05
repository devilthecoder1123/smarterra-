import { EDIT_STATUS } from '@/shared/constants/editStatus';

export const deriveAllEdits = (byId, allIds) => allIds.map((id) => byId[id]);

export const deriveEditsByAuthor = (edits, authorId) =>
  edits.filter((edit) => edit.authorId === authorId);

export const derivePendingEdits = (edits) =>
  edits.filter((edit) => edit.status === EDIT_STATUS.PENDING_APPROVAL);

export const deriveApprovedEdits = (edits) =>
  edits.filter((edit) => edit.status === EDIT_STATUS.APPROVED);

export const deriveTasksForOperator = (edits, tasksByEditId, operatorId) =>
  edits.filter(
    (edit) =>
      tasksByEditId[edit.id]?.assignedOperatorId === operatorId &&
      edit.status === EDIT_STATUS.ASSIGNED,
  );

export const deriveEditsInvolvingOperator = (edits, tasksByEditId, operatorId) =>
  edits.filter((edit) => tasksByEditId[edit.id]?.assignedOperatorId === operatorId);

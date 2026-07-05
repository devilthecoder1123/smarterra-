import { EDIT_STATUS } from '@/shared/constants/editStatus';
import { IllegalTransitionError } from '@/domain/shared/errors';

export const EDIT_EVENT = Object.freeze({
  ASSIGN: 'ASSIGN',
  RECALL: 'RECALL',
  SUBMIT_FIELD: 'SUBMIT_FIELD',
  SUBMIT_FOR_APPROVAL: 'SUBMIT_FOR_APPROVAL',
  APPROVE: 'APPROVE',
  REJECT: 'REJECT',
  PUBLISH: 'PUBLISH',
});

const { DRAFT, ASSIGNED, FIELD_SUBMITTED, PENDING_APPROVAL, APPROVED, PUBLISHED, REJECTED } =
  EDIT_STATUS;

const TRANSITIONS = Object.freeze({
  [EDIT_EVENT.ASSIGN]: { [DRAFT]: ASSIGNED, [REJECTED]: ASSIGNED },
  [EDIT_EVENT.RECALL]: { [ASSIGNED]: DRAFT, [FIELD_SUBMITTED]: DRAFT },
  [EDIT_EVENT.SUBMIT_FIELD]: { [ASSIGNED]: FIELD_SUBMITTED },
  [EDIT_EVENT.SUBMIT_FOR_APPROVAL]: {
    [DRAFT]: PENDING_APPROVAL,
    [FIELD_SUBMITTED]: PENDING_APPROVAL,
    [REJECTED]: PENDING_APPROVAL,
  },
  [EDIT_EVENT.APPROVE]: { [PENDING_APPROVAL]: APPROVED },
  [EDIT_EVENT.REJECT]: { [PENDING_APPROVAL]: REJECTED },
  [EDIT_EVENT.PUBLISH]: { [APPROVED]: PUBLISHED },
});

export const getNextStatus = (event, fromStatus) => TRANSITIONS[event]?.[fromStatus] ?? null;

export const canTransition = (event, fromStatus) => getNextStatus(event, fromStatus) !== null;

export const assertTransition = (event, fromStatus) => {
  const next = getNextStatus(event, fromStatus);
  if (next === null) {
    throw new IllegalTransitionError(`Cannot "${event}" an edit in state "${fromStatus}".`);
  }
  return next;
};

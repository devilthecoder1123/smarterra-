import { ROLE } from '@/shared/constants/roles';
import { ACTION } from '@/shared/constants/actions';
import { isEditable } from '@/domain/edit/edit';
import { EDIT_EVENT, canTransition } from '@/domain/edit/stateMachine';

// The single source of RBAC rules, used by both the UI and the services.
// Two layers: a coarse role→action capability, then a contextual guard for
// edit-scoped actions (ownership/assignment + the state machine).

const ROLE_CAPABILITIES = Object.freeze({
  [ROLE.ADMIN]: new Set([
    ACTION.VIEW_NETWORK,
    ACTION.APPROVE_EDIT,
    ACTION.REJECT_EDIT,
    ACTION.PUBLISH_EDIT,
    ACTION.POST_COMMENT,
  ]),
  [ROLE.EDITOR]: new Set([
    ACTION.VIEW_NETWORK,
    ACTION.EDIT_ELEMENT,
    ACTION.ADD_ELEMENT,
    ACTION.REMOVE_ELEMENT,
    ACTION.ASSIGN_TASK,
    ACTION.SUBMIT_FOR_APPROVAL,
    ACTION.POST_COMMENT,
  ]),
  [ROLE.OPERATOR]: new Set([ACTION.VIEW_NETWORK, ACTION.SUBMIT_FIELD_FORM, ACTION.POST_COMMENT]),
});

const isAuthor = (user, edit) => Boolean(edit) && edit.authorId === user.id;
const isAssignedOperator = (user, task) => Boolean(task) && task.assignedOperatorId === user.id;

/**
 * Contextual guards for edit-scoped actions. Each receives `(user, ctx)` where
 * ctx is `{ edit, task }`, and returns true only when the action is legal right
 * now. Actions absent from this map (VIEW_NETWORK, POST_COMMENT) have no
 * contextual constraint. The state part delegates to the state machine so
 * "can I?" and "is the transition legal?" can never disagree.
 */
const CONTEXTUAL_GUARDS = Object.freeze({
  [ACTION.EDIT_ELEMENT]: (user, { edit }) => isAuthor(user, edit) && isEditable(edit),
  [ACTION.ADD_ELEMENT]: (user, { edit }) => isAuthor(user, edit) && isEditable(edit),
  [ACTION.REMOVE_ELEMENT]: (user, { edit }) => isAuthor(user, edit) && isEditable(edit),
  [ACTION.ASSIGN_TASK]: (user, { edit }) =>
    isAuthor(user, edit) && canTransition(EDIT_EVENT.ASSIGN, edit.status),
  [ACTION.SUBMIT_FOR_APPROVAL]: (user, { edit }) =>
    isAuthor(user, edit) && canTransition(EDIT_EVENT.SUBMIT_FOR_APPROVAL, edit.status),
  [ACTION.SUBMIT_FIELD_FORM]: (user, { edit, task }) =>
    isAssignedOperator(user, task) && canTransition(EDIT_EVENT.SUBMIT_FIELD, edit.status),
  [ACTION.APPROVE_EDIT]: (_user, { edit }) => canTransition(EDIT_EVENT.APPROVE, edit.status),
  [ACTION.REJECT_EDIT]: (_user, { edit }) => canTransition(EDIT_EVENT.REJECT, edit.status),
  [ACTION.PUBLISH_EDIT]: (_user, { edit }) => canTransition(EDIT_EVENT.PUBLISH, edit.status),
});

/**
 * The single authorisation predicate.
 * @param {{ id: string, role: string } | null} user
 * @param {string} action  one of ACTION
 * @param {{ edit?: object, task?: object }} [context]  scoped resources
 */
export const can = (user, action, context = {}) => {
  if (!user) return false;
  if (!ROLE_CAPABILITIES[user.role]?.has(action)) return false;

  const guard = CONTEXTUAL_GUARDS[action];
  if (!guard) return true;

  // An edit-scoped action with no edit supplied cannot be authorised.
  if (!context.edit) return false;
  return guard(user, context);
};

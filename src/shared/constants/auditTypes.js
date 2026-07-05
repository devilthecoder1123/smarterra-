export const AUDIT_TYPE = Object.freeze({
  EDIT_CREATED: 'EDIT_CREATED',
  ELEMENT_ADDED: 'ELEMENT_ADDED',
  ELEMENT_UPDATED: 'ELEMENT_UPDATED',
  ELEMENT_REMOVED: 'ELEMENT_REMOVED',
  PIPE_SPLIT: 'PIPE_SPLIT',
  TASK_ASSIGNED: 'TASK_ASSIGNED',
  FIELD_SUBMITTED: 'FIELD_SUBMITTED',
  SUBMITTED_FOR_APPROVAL: 'SUBMITTED_FOR_APPROVAL',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  PUBLISHED: 'PUBLISHED',
  COMMENT_ADDED: 'COMMENT_ADDED',
});

export const AUDIT_LABEL = Object.freeze({
  [AUDIT_TYPE.EDIT_CREATED]: 'created the edit',
  [AUDIT_TYPE.ELEMENT_ADDED]: 'added an element',
  [AUDIT_TYPE.ELEMENT_UPDATED]: 'updated element properties',
  [AUDIT_TYPE.ELEMENT_REMOVED]: 'removed an element',
  [AUDIT_TYPE.PIPE_SPLIT]: 'split a pipe',
  [AUDIT_TYPE.TASK_ASSIGNED]: 'assigned a field task',
  [AUDIT_TYPE.FIELD_SUBMITTED]: 'submitted the field form',
  [AUDIT_TYPE.SUBMITTED_FOR_APPROVAL]: 'submitted the edit for approval',
  [AUDIT_TYPE.APPROVED]: 'approved the edit',
  [AUDIT_TYPE.REJECTED]: 'rejected the edit',
  [AUDIT_TYPE.PUBLISHED]: 'published the edit to the default network',
  [AUDIT_TYPE.COMMENT_ADDED]: 'posted a comment',
});

import { useEditStore } from '@/store/editStore';
import { useTaskStore } from '@/store/taskStore';
import { ACTION } from '@/shared/constants/actions';
import { AUDIT_TYPE } from '@/shared/constants/auditTypes';
import { ROLE } from '@/shared/constants/roles';
import { now } from '@/shared/utils/clock';
import { DomainError } from '@/domain/shared/errors';
import { getUserById } from '@/shared/data/users';

import { EDIT_EVENT, assertTransition } from '@/domain/edit/stateMachine';
import { createFieldTask, createFieldSubmission } from '@/domain/field-task/fieldTask';

import { permissionService } from '@/services/permission.service';
import { auditService } from '@/services/audit.service';
import { requireCurrentUser, requireEdit, getTask } from '@/services/serviceContext';

export const fieldTaskService = {
  assignTask(editId, { assignedOperatorId, instruction }) {
    const user = requireCurrentUser();
    const edit = requireEdit(editId);
    permissionService.assertCan(ACTION.ASSIGN_TASK, { edit });

    const operator = getUserById(assignedOperatorId);
    if (!operator || operator.role !== ROLE.OPERATOR) {
      throw new DomainError('A field task must be assigned to an Operator.');
    }
    const nextStatus = assertTransition(EDIT_EVENT.ASSIGN, edit.status);

    useTaskStore
      .getState()
      .setTask(
        editId,
        createFieldTask({ instruction, assignedOperatorId, assignedBy: user.id, timestamp: now() }),
      );
    useEditStore.getState().updateEdit(editId, (draft) => {
      draft.status = nextStatus;
      draft.updatedAt = now();
      auditService.recordAudit(draft, {
        type: AUDIT_TYPE.TASK_ASSIGNED,
        actorId: user.id,
        payload: { assignedOperatorId, instruction: instruction.trim() },
      });
    });
  },

  submitFieldForm(editId, submission) {
    const user = requireCurrentUser();
    const edit = requireEdit(editId);
    const task = getTask(editId);
    permissionService.assertCan(ACTION.SUBMIT_FIELD_FORM, { edit, task });

    const nextStatus = assertTransition(EDIT_EVENT.SUBMIT_FIELD, edit.status);

    useTaskStore.getState().updateTask(editId, (draft) => {
      draft.submission = createFieldSubmission({
        ...submission,
        submittedBy: user.id,
        timestamp: now(),
      });
    });
    useEditStore.getState().updateEdit(editId, (draft) => {
      draft.status = nextStatus;
      draft.updatedAt = now();
      auditService.recordAudit(draft, {
        type: AUDIT_TYPE.FIELD_SUBMITTED,
        actorId: user.id,
        payload: { observedValue: submission.observedValue, condition: submission.condition },
      });
    });
  },
};

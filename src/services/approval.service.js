import { useEditStore } from '@/store/editStore';
import { useNetworkStore } from '@/store/networkStore';
import { ACTION } from '@/shared/constants/actions';
import { AUDIT_TYPE } from '@/shared/constants/auditTypes';
import { now } from '@/shared/utils/clock';
import { DomainError } from '@/domain/shared/errors';

import { EDIT_EVENT, assertTransition } from '@/domain/edit/stateMachine';
import { applyPatch } from '@/domain/network/network';

import { permissionService } from '@/services/permission.service';
import { auditService } from '@/services/audit.service';
import {
  requireCurrentUser,
  requireEdit,
  getPublishedNetwork,
  getNetworkVersion,
} from '@/services/serviceContext';

export const approvalService = {
  approve(editId) {
    const user = requireCurrentUser();
    const edit = requireEdit(editId);
    permissionService.assertCan(ACTION.APPROVE_EDIT, { edit });
    const nextStatus = assertTransition(EDIT_EVENT.APPROVE, edit.status);

    useEditStore.getState().updateEdit(editId, (draft) => {
      draft.status = nextStatus;
      draft.rejectionReason = null;
      draft.updatedAt = now();
      auditService.recordAudit(draft, { type: AUDIT_TYPE.APPROVED, actorId: user.id });
    });
  },

  reject(editId, reason) {
    const user = requireCurrentUser();
    const edit = requireEdit(editId);
    permissionService.assertCan(ACTION.REJECT_EDIT, { edit });
    if (!reason?.trim()) throw new DomainError('A rejection reason is required.');
    const nextStatus = assertTransition(EDIT_EVENT.REJECT, edit.status);

    useEditStore.getState().updateEdit(editId, (draft) => {
      draft.status = nextStatus;
      draft.rejectionReason = reason.trim();
      draft.updatedAt = now();
      auditService.recordAudit(draft, {
        type: AUDIT_TYPE.REJECTED,
        actorId: user.id,
        payload: { reason: reason.trim() },
      });
    });
  },

  publish(editId) {
    const user = requireCurrentUser();
    const edit = requireEdit(editId);
    permissionService.assertCan(ACTION.PUBLISH_EDIT, { edit });
    const nextStatus = assertTransition(EDIT_EVENT.PUBLISH, edit.status);

    const mergedNetwork = applyPatch(getPublishedNetwork(), edit.changes);
    const nextVersion = getNetworkVersion() + 1;
    useNetworkStore.getState().setPublished(mergedNetwork, nextVersion);

    useEditStore.getState().updateEdit(editId, (draft) => {
      draft.status = nextStatus;
      draft.updatedAt = now();
      auditService.recordAudit(draft, {
        type: AUDIT_TYPE.PUBLISHED,
        actorId: user.id,
        payload: { networkVersion: nextVersion },
      });
    });
  },
};

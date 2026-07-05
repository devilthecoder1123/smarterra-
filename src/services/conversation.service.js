import { useEditStore } from '@/store/editStore';
import { ACTION } from '@/shared/constants/actions';
import { AUDIT_TYPE } from '@/shared/constants/auditTypes';
import { now } from '@/shared/utils/clock';
import { DomainError } from '@/domain/shared/errors';

import { createComment } from '@/domain/conversation/comment';

import { permissionService } from '@/services/permission.service';
import { auditService } from '@/services/audit.service';
import { requireCurrentUser, requireEdit } from '@/services/serviceContext';

export const conversationService = {
  postComment(editId, body) {
    const user = requireCurrentUser();
    const edit = requireEdit(editId);
    permissionService.assertCan(ACTION.POST_COMMENT, { edit });
    if (!body?.trim()) throw new DomainError('A comment cannot be empty.');

    useEditStore.getState().updateEdit(editId, (draft) => {
      draft.thread.push(
        createComment({ authorId: user.id, authorRole: user.role, body, timestamp: now() }),
      );
      draft.updatedAt = now();
      auditService.recordAudit(draft, { type: AUDIT_TYPE.COMMENT_ADDED, actorId: user.id });
    });
  },
};

import { createAuditEvent } from '@/domain/audit/auditEvent';
import { now } from '@/shared/utils/clock';

export const auditService = {
  recordAudit(editDraft, { type, actorId, payload = {} }) {
    editDraft.audit.push(createAuditEvent({ type, actorId, timestamp: now(), payload }));
  },
};

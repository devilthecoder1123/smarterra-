import { createId } from '@/domain/shared/id';

export const createAuditEvent = ({ type, actorId, timestamp, payload = {} }) => ({
  id: createId('audit'),
  type,
  actorId,
  timestamp,
  payload,
});

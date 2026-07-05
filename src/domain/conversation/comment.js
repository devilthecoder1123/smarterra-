import { createId } from '@/domain/shared/id';

export const createComment = ({ authorId, authorRole, body, timestamp }) => ({
  id: createId('cmt'),
  authorId,
  authorRole,
  body: body.trim(),
  timestamp,
});

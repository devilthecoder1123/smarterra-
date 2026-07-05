import { useState } from 'react';

import { Panel } from '@/shared/components/Panel';
import { Button } from '@/shared/components/Button';
import { Badge } from '@/shared/components/Badge';
import { TextAreaField } from '@/shared/components/fields';
import { EmptyState } from '@/shared/components/EmptyState';
import { ROLE_LABEL } from '@/shared/constants/roles';
import { ACTION } from '@/shared/constants/actions';
import { getUserById } from '@/shared/data/users';
import { formatRelativeTime } from '@/shared/utils/format';

import { usePermissions } from '@/shared/hooks/usePermissions';
import { useAction } from '@/shared/hooks/useAction';
import { conversationService } from '@/services/conversation.service';

const ROLE_INTENT = { ADMIN: 'success', EDITOR: 'info', OPERATOR: 'warning' };

export function ConversationThread({ edit }) {
  const [body, setBody] = useState('');
  const { can } = usePermissions();
  const run = useAction();

  const canComment = can(ACTION.POST_COMMENT, edit);

  const submit = (e) => {
    e.preventDefault();
    if (!body.trim()) return;
    const result = run(() => conversationService.postComment(edit.id, body));
    if (result !== undefined) setBody('');
  };

  return (
    <Panel title={`Conversation (${edit.thread.length})`}>
      <div className="flex flex-col gap-2">
        {edit.thread.length === 0 ? (
          <EmptyState hint="No messages yet." />
        ) : (
          edit.thread.map((comment) => {
            const author = getUserById(comment.authorId);
            return (
              <div
                key={comment.id}
                className="flex flex-col gap-0.5 rounded-md bg-surface-sunken px-3 py-2"
              >
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold">{author?.name ?? 'Unknown'}</span>
                  <Badge intent={ROLE_INTENT[comment.authorRole]}>
                    {ROLE_LABEL[comment.authorRole]}
                  </Badge>
                  <span className="text-slate-400">· {formatRelativeTime(comment.timestamp)}</span>
                </div>
                <div>{comment.body}</div>
              </div>
            );
          })
        )}

        {canComment && (
          <form className="flex flex-col gap-2" onSubmit={submit}>
            <TextAreaField
              placeholder="Write a comment…"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
            <div className="flex justify-end">
              <Button type="submit" variant="primary" size="sm" disabled={!body.trim()}>
                Post
              </Button>
            </div>
          </form>
        )}
      </div>
    </Panel>
  );
}

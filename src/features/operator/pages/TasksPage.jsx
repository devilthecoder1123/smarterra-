import { useMemo } from 'react';

import { Panel } from '@/shared/components/Panel';
import { useEdits } from '@/shared/hooks/useEdits';
import { useCurrentUser } from '@/shared/hooks/useCurrentUser';
import { useTasksByEditId } from '@/shared/hooks/useTask';
import { EDIT_STATUS } from '@/shared/constants/editStatus';
import { deriveTasksForOperator, deriveEditsInvolvingOperator } from '@/store/derive';
import { EditList } from '@/features/edit-inspector/components/EditList';

export function TasksPage() {
  const user = useCurrentUser();
  const edits = useEdits();
  const tasksByEditId = useTasksByEditId();

  const openTasks = useMemo(
    () => (user ? deriveTasksForOperator(edits, tasksByEditId, user.id) : []),
    [edits, tasksByEditId, user],
  );
  const submittedTasks = useMemo(
    () =>
      user
        ? deriveEditsInvolvingOperator(edits, tasksByEditId, user.id).filter(
            (edit) => edit.status !== EDIT_STATUS.ASSIGNED,
          )
        : [],
    [edits, tasksByEditId, user],
  );

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 p-6">
      <div>
        <h1 className="text-xl font-semibold">My Field Tasks</h1>
        <p className="mt-1 text-slate-500">Verify on site and record what you find.</p>
      </div>

      <Panel title={`Open (${openTasks.length})`}>
        <EditList edits={openTasks} emptyTitle="No open tasks" emptyHint="You're all caught up." />
      </Panel>

      <Panel title={`Submitted (${submittedTasks.length})`}>
        <EditList edits={submittedTasks} emptyTitle="Nothing submitted yet" />
      </Panel>
    </div>
  );
}

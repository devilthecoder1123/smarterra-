import { useState } from 'react';

import { Panel } from '@/shared/components/Panel';
import { Button } from '@/shared/components/Button';
import { ACTION } from '@/shared/constants/actions';
import { changeCount } from '@/domain/edit/edit';
import { usePermissions } from '@/shared/hooks/usePermissions';
import { useAction } from '@/shared/hooks/useAction';
import { editorService } from '@/services/editor.service';
import { AssignTaskModal } from '@/features/editor/components/AssignTaskModal';

export function EditorActions({ edit }) {
  const [assignOpen, setAssignOpen] = useState(false);
  const { can } = usePermissions();
  const run = useAction();

  const canAssign = can(ACTION.ASSIGN_TASK, edit);
  const canSubmit = can(ACTION.SUBMIT_FOR_APPROVAL, edit);
  if (!canAssign && !canSubmit) return null;

  const hasChanges = changeCount(edit) > 0;

  return (
    <Panel title="Editor Actions">
      <div className="flex flex-col gap-2">
        {canAssign && (
          <Button variant="secondary" block onClick={() => setAssignOpen(true)}>
            Assign field task to operator
          </Button>
        )}
        {canSubmit && (
          <Button
            variant="primary"
            block
            disabled={!hasChanges}
            onClick={() =>
              run(() => editorService.submitForApproval(edit.id), {
                success: 'Edit submitted for approval.',
              })
            }
          >
            Submit for approval
          </Button>
        )}
        <p className="text-xs text-slate-400">
          {canSubmit && !hasChanges
            ? 'Make at least one change on the map (edit a property, add/remove an element, or split a pipe) with this edit active before submitting.'
            : 'Edit the network on the map with this edit active, then submit it here for Admin review.'}
        </p>
      </div>
      <AssignTaskModal edit={edit} open={assignOpen} onClose={() => setAssignOpen(false)} />
    </Panel>
  );
}

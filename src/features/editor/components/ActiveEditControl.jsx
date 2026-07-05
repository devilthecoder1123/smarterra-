import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { Panel } from '@/shared/components/Panel';
import { Button } from '@/shared/components/Button';
import { EditStatusBadge } from '@/shared/components/EditStatusBadge';
import { editDetailPath } from '@/shared/constants/routes';
import { EDITABLE_EDIT_STATUSES } from '@/shared/constants/editStatus';

import { useEdits } from '@/shared/hooks/useEdits';
import { useCurrentUser } from '@/shared/hooks/useCurrentUser';
import { NewEditModal } from '@/features/editor/components/NewEditModal';

export function ActiveEditControl({ activeEdit, activeEditId, onSelect }) {
  const [modalOpen, setModalOpen] = useState(false);
  const edits = useEdits();
  const user = useCurrentUser();

  const editableEdits = useMemo(
    () =>
      edits.filter(
        (edit) => edit.authorId === user?.id && EDITABLE_EDIT_STATUSES.includes(edit.status),
      ),
    [edits, user],
  );

  return (
    <Panel
      title="Active Edit"
      actions={
        <Button size="sm" variant="primary" onClick={() => setModalOpen(true)}>
          + New
        </Button>
      }
    >
      <div className="flex flex-col gap-2">
        <select
          className="w-full rounded-md border border-line-strong bg-white px-3 py-2 text-[13px] focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-soft"
          value={activeEditId ?? ''}
          onChange={(e) => onSelect(e.target.value || null)}
        >
          <option value="">— No active edit —</option>
          {editableEdits.map((edit) => (
            <option key={edit.id} value={edit.id}>
              {edit.title}
            </option>
          ))}
        </select>

        {activeEdit ? (
          <div className="flex items-center justify-between">
            <EditStatusBadge status={activeEdit.status} />
            <Link
              className="text-xs text-accent hover:underline"
              to={editDetailPath(activeEdit.id)}
            >
              Open details →
            </Link>
          </div>
        ) : (
          <p className="text-xs text-slate-400">
            Create or select a draft edit to start changing the network. Nothing is published until
            an Admin approves and publishes it.
          </p>
        )}
      </div>

      <NewEditModal open={modalOpen} onClose={() => setModalOpen(false)} onCreated={onSelect} />
    </Panel>
  );
}

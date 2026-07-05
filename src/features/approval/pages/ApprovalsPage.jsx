import { useMemo } from 'react';

import { Panel } from '@/shared/components/Panel';
import { useEdits } from '@/shared/hooks/useEdits';
import { derivePendingEdits, deriveApprovedEdits } from '@/store/derive';
import { EditList } from '@/features/edit-inspector/components/EditList';

export function ApprovalsPage() {
  const edits = useEdits();
  const pending = useMemo(() => derivePendingEdits(edits), [edits]);
  const approved = useMemo(() => deriveApprovedEdits(edits), [edits]);

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 p-6">
      <div>
        <h1 className="text-xl font-semibold">Approvals</h1>
        <p className="mt-1 text-slate-500">Review proposed changes before they go live.</p>
      </div>

      <Panel title={`Pending review (${pending.length})`}>
        <EditList
          edits={pending}
          emptyTitle="Queue is empty"
          emptyHint="No edits are waiting for review."
        />
      </Panel>

      <Panel title={`Approved · ready to publish (${approved.length})`}>
        <EditList edits={approved} emptyTitle="Nothing to publish" />
      </Panel>
    </div>
  );
}

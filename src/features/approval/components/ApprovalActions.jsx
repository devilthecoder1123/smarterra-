import { useState } from 'react';

import { Panel } from '@/shared/components/Panel';
import { Button } from '@/shared/components/Button';
import { ACTION } from '@/shared/constants/actions';
import { usePermissions } from '@/shared/hooks/usePermissions';
import { useAction } from '@/shared/hooks/useAction';
import { approvalService } from '@/services/approval.service';
import { RejectModal } from '@/features/approval/components/RejectModal';

export function ApprovalActions({ edit }) {
  const [rejectOpen, setRejectOpen] = useState(false);
  const { can } = usePermissions();
  const run = useAction();

  const canApprove = can(ACTION.APPROVE_EDIT, edit);
  const canReject = can(ACTION.REJECT_EDIT, edit);
  const canPublish = can(ACTION.PUBLISH_EDIT, edit);
  if (!canApprove && !canReject && !canPublish) return null;

  return (
    <Panel title="Admin Review">
      <div className="flex flex-col gap-2">
        {canApprove && (
          <Button
            variant="success"
            block
            onClick={() =>
              run(() => approvalService.approve(edit.id), { success: 'Edit approved.' })
            }
          >
            Approve
          </Button>
        )}
        {canReject && (
          <Button variant="danger" block onClick={() => setRejectOpen(true)}>
            Reject…
          </Button>
        )}
        {canPublish && (
          <>
            <Button
              variant="primary"
              block
              onClick={() =>
                run(() => approvalService.publish(edit.id), {
                  success: 'Published to the default network.',
                })
              }
            >
              Publish to default network
            </Button>
            <p className="text-xs text-slate-400">
              Approved. Publishing merges these changes into the network everyone sees.
            </p>
          </>
        )}
      </div>
      <RejectModal edit={edit} open={rejectOpen} onClose={() => setRejectOpen(false)} />
    </Panel>
  );
}

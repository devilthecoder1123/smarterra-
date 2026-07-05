import { Panel } from '@/shared/components/Panel';
import { EditStatusBadge } from '@/shared/components/EditStatusBadge';
import { EDIT_STATUS } from '@/shared/constants/editStatus';
import { getUserById } from '@/shared/data/users';
import { formatTimestamp } from '@/shared/utils/format';
import { useNetworkVersion } from '@/shared/hooks/useNetwork';

export function EditSummary({ edit }) {
  const author = getUserById(edit.authorId);
  const currentVersion = useNetworkVersion();
  const isStale = edit.status !== EDIT_STATUS.PUBLISHED && edit.baseVersion !== currentVersion;

  return (
    <Panel title={edit.title} actions={<EditStatusBadge status={edit.status} />}>
      <div className="flex flex-col gap-2">
        {edit.description && <p className="text-[13px]">{edit.description}</p>}

        <div className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 text-[13px]">
          <span className="text-slate-500">Author</span>
          <span className="text-right">{author?.name ?? 'Unknown'}</span>
          <span className="text-slate-500">Created</span>
          <span className="text-right">{formatTimestamp(edit.createdAt)}</span>
          <span className="text-slate-500">Last updated</span>
          <span className="text-right">{formatTimestamp(edit.updatedAt)}</span>
          <span className="text-slate-500">Based on network</span>
          <span className="text-right">v{edit.baseVersion}</span>
        </div>

        {edit.status === EDIT_STATUS.REJECTED && edit.rejectionReason && (
          <div className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-700">
            Rejected: {edit.rejectionReason}
          </div>
        )}

        {isStale && (
          <div className="rounded-md bg-amber-50 px-3 py-2 text-xs text-amber-700">
            The published network has advanced to v{currentVersion} since this edit was drafted (v
            {edit.baseVersion}). Its patch will still merge cleanly, but review for conflicts.
          </div>
        )}
      </div>
    </Panel>
  );
}

import { Panel } from '@/shared/components/Panel';
import { Badge } from '@/shared/components/Badge';
import { getUserById } from '@/shared/data/users';
import { formatTimestamp } from '@/shared/utils/format';
import { FIELD_CONDITION_LABEL } from '@/shared/constants/fieldCondition';
import { useTask } from '@/shared/hooks/useTask';

const CONDITION_INTENT = { GOOD: 'success', FAIR: 'info', POOR: 'warning', CRITICAL: 'danger' };
const KEY = 'text-slate-500';
const VAL = 'text-right';

export function FieldTaskCard({ edit }) {
  const task = useTask(edit.id);
  if (!task) return null;

  const operator = getUserById(task.assignedOperatorId);
  const submission = task.submission;

  return (
    <Panel title="Field Task">
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 text-[13px]">
          <span className={KEY}>Assigned to</span>
          <span className={VAL}>{operator?.name ?? 'Unknown'}</span>
          <span className={KEY}>Assigned</span>
          <span className={VAL}>{formatTimestamp(task.assignedAt)}</span>
        </div>
        <div>
          <span className="text-xs font-semibold text-slate-500">Instruction</span>
          <p className="text-[13px]">{task.instruction}</p>
        </div>

        <div className="h-px bg-line" />

        {submission ? (
          <>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Field Submission</span>
              <Badge intent={CONDITION_INTENT[submission.condition]}>
                {FIELD_CONDITION_LABEL[submission.condition]}
              </Badge>
            </div>
            <div className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 text-[13px]">
              <span className={KEY}>Observed value</span>
              <span className={VAL}>{submission.observedValue}</span>
              <span className={KEY}>Submitted by</span>
              <span className={VAL}>{getUserById(submission.submittedBy)?.name ?? '—'}</span>
              <span className={KEY}>Submitted at</span>
              <span className={VAL}>{formatTimestamp(submission.submittedAt)}</span>
            </div>
            {submission.notes && (
              <div>
                <span className="text-xs font-semibold text-slate-500">Notes</span>
                <p className="text-[13px]">{submission.notes}</p>
              </div>
            )}
            {submission.photoName && (
              <div className="text-xs text-slate-500">Attachment: {submission.photoName}</div>
            )}
          </>
        ) : (
          <p className="text-xs text-slate-400">Awaiting the operator&apos;s field submission.</p>
        )}
      </div>
    </Panel>
  );
}

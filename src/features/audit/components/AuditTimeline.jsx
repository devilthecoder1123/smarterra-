import { Panel } from '@/shared/components/Panel';
import { EmptyState } from '@/shared/components/EmptyState';
import { Timeline, TimelineItem } from '@/shared/components/Timeline';
import { AUDIT_LABEL } from '@/shared/constants/auditTypes';
import { formatTimestamp } from '@/shared/utils/format';
import { describeAuditDetail, auditActorName } from '@/features/audit/auditNarrative';

export function AuditTimeline({ edit }) {
  return (
    <Panel title="Audit Trail" scroll>
      {edit.audit.length === 0 ? (
        <EmptyState hint="No activity recorded yet." />
      ) : (
        <Timeline>
          {edit.audit.map((event, index) => {
            const detail = describeAuditDetail(event);
            return (
              <TimelineItem
                key={event.id}
                isLast={index === edit.audit.length - 1}
                meta={formatTimestamp(event.timestamp)}
              >
                <div>
                  <strong>{auditActorName(event)}</strong> {AUDIT_LABEL[event.type]}
                </div>
                {detail && <div className="text-xs text-slate-500">{detail}</div>}
              </TimelineItem>
            );
          })}
        </Timeline>
      )}
    </Panel>
  );
}

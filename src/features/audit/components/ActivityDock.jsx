import { AUDIT_LABEL } from '@/shared/constants/auditTypes';
import { formatRelativeTime } from '@/shared/utils/format';
import { describeAuditDetail, auditActorName } from '@/features/audit/auditNarrative';

export function ActivityDock({ edit }) {
  const recent = edit ? [...edit.audit].slice(-8).reverse() : [];

  return (
    <section className="flex h-40 flex-col border-t border-line bg-white">
      <header className="flex items-center justify-between border-b border-line px-4 py-2">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Activity</h3>
        {edit && <span className="text-xs text-slate-400">{edit.title}</span>}
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-2">
        {!edit ? (
          <p className="text-xs text-slate-400">
            Select or create an edit to see its activity here.
          </p>
        ) : recent.length === 0 ? (
          <p className="text-xs text-slate-400">No activity recorded yet.</p>
        ) : (
          <ul className="flex flex-col gap-1.5">
            {recent.map((event) => {
              const detail = describeAuditDetail(event);
              return (
                <li key={event.id} className="flex items-baseline gap-2 text-[13px]">
                  <span className="w-16 shrink-0 text-2xs text-slate-400">
                    {formatRelativeTime(event.timestamp)}
                  </span>
                  <span>
                    <strong>{auditActorName(event)}</strong> {AUDIT_LABEL[event.type]}
                    {detail && <span className="text-slate-500"> — {detail}</span>}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

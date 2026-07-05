import { useMemo } from 'react';

import { Panel } from '@/shared/components/Panel';
import { Badge } from '@/shared/components/Badge';
import { EmptyState } from '@/shared/components/EmptyState';
import { humanizeFieldName } from '@/shared/utils/format';
import { usePublishedNetwork } from '@/shared/hooks/useNetwork';
import { computeDiff, DIFF_KIND } from '@/domain/edit/diff';

const KIND_INTENT = {
  [DIFF_KIND.ADDED]: 'success',
  [DIFF_KIND.MODIFIED]: 'warning',
  [DIFF_KIND.REMOVED]: 'danger',
};
const KIND_LABEL = {
  [DIFF_KIND.ADDED]: 'Added',
  [DIFF_KIND.MODIFIED]: 'Modified',
  [DIFF_KIND.REMOVED]: 'Removed',
};

export function DiffViewer({ edit }) {
  const published = usePublishedNetwork();
  const entries = useMemo(() => computeDiff(published, edit.changes), [published, edit.changes]);

  return (
    <Panel title={`Proposed Changes (${entries.length})`}>
      {entries.length === 0 ? (
        <EmptyState hint="This edit has no changes yet." />
      ) : (
        <div className="flex flex-col gap-2">
          {entries.map((entry) => (
            <div
              key={`${entry.kind}-${entry.elementId}`}
              className="rounded-md border border-line p-3"
            >
              <div className="flex items-center justify-between">
                <span>
                  <strong>{entry.elementLabel}</strong>{' '}
                  <span className="font-mono text-xs text-slate-500">{entry.elementId}</span>
                </span>
                <Badge intent={KIND_INTENT[entry.kind]}>{KIND_LABEL[entry.kind]}</Badge>
              </div>

              {entry.kind === DIFF_KIND.MODIFIED &&
                entry.fields.map((f) => (
                  <div
                    key={f.field}
                    className="grid grid-cols-[120px_1fr] gap-2 py-0.5 text-[13px]"
                  >
                    <span className="text-slate-500">{humanizeFieldName(f.field)}</span>
                    <span>
                      <span className="text-red-600 line-through">{String(f.before)}</span>
                      <span className="mx-1 text-slate-400">→</span>
                      <span className="font-semibold text-emerald-600">{String(f.after)}</span>
                    </span>
                  </div>
                ))}

              {entry.kind === DIFF_KIND.ADDED &&
                entry.fields
                  .filter((f) => f.field !== 'coordinates')
                  .map((f) => (
                    <div
                      key={f.field}
                      className="grid grid-cols-[120px_1fr] gap-2 py-0.5 text-[13px]"
                    >
                      <span className="text-slate-500">{humanizeFieldName(f.field)}</span>
                      <span className="font-semibold text-emerald-600">{String(f.after)}</span>
                    </div>
                  ))}
            </div>
          ))}
        </div>
      )}
    </Panel>
  );
}

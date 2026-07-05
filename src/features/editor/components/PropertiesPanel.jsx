import { Fragment } from 'react';
import { Panel } from '@/shared/components/Panel';
import { Button } from '@/shared/components/Button';
import { Badge } from '@/shared/components/Badge';
import { EmptyState } from '@/shared/components/EmptyState';
import { ELEMENT_LABEL, isLinkType } from '@/shared/constants/elementTypes';
import { getFieldMeta } from '@/domain/network/elementSchema';
import { useAction } from '@/shared/hooks/useAction';
import { editorService } from '@/services/editor.service';
import { PropertyForm } from '@/features/editor/components/PropertyForm';

const KEY = 'text-slate-500';
const VAL = 'text-right tabular-nums';

export function PropertiesPanel({ element, editId, canEdit, onDeleted }) {
  const run = useAction();

  if (!element) {
    return (
      <Panel title="Properties">
        <EmptyState title="No element selected" hint="Click a node or pipe on the map." />
      </Panel>
    );
  }

  const handleDelete = () => {
    if (
      !window.confirm(
        `Delete ${ELEMENT_LABEL[element.type]} ${element.id}? Attached pipes are removed too.`,
      )
    ) {
      return;
    }
    const removed = run(() => editorService.removeElement(editId, element.id), {
      success: 'Element removed from the edit.',
    });
    if (removed) onDeleted?.();
  };

  return (
    <Panel
      title="Properties"
      actions={<Badge intent="neutral">{ELEMENT_LABEL[element.type]}</Badge>}
    >
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 text-[13px]">
          <span className={KEY}>ID</span>
          <span className={`${VAL} font-mono text-xs`}>{element.id}</span>
          {isLinkType(element.type) && (
            <>
              <span className={KEY}>From → To</span>
              <span className={`${VAL} font-mono text-xs`}>
                {element.start} → {element.end}
              </span>
            </>
          )}
        </div>

        <div className="h-px bg-line" />

        {canEdit ? (
          <>
            <PropertyForm element={element} editId={editId} />
            <Button variant="danger" size="sm" onClick={handleDelete}>
              Delete element
            </Button>
          </>
        ) : (
          <div className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 text-[13px]">
            {getFieldMeta(element.type).map((field) => (
              <Fragment key={field.name}>
                <span className={KEY}>{field.label}</span>
                <span className={VAL}>
                  {element[field.name]}
                  {field.unit ? ` ${field.unit}` : ''}
                </span>
              </Fragment>
            ))}
          </div>
        )}
      </div>
    </Panel>
  );
}

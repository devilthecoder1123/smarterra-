import { EmptyState } from '@/shared/components/EmptyState';
import { EditRow } from '@/features/edit-inspector/components/EditRow';

export function EditList({ edits, emptyTitle = 'Nothing here', emptyHint }) {
  if (edits.length === 0) {
    return <EmptyState title={emptyTitle} hint={emptyHint} />;
  }
  const sorted = [...edits].sort((a, b) => b.updatedAt - a.updatedAt);
  return (
    <div className="flex flex-col gap-2">
      {sorted.map((edit) => (
        <EditRow key={edit.id} edit={edit} />
      ))}
    </div>
  );
}

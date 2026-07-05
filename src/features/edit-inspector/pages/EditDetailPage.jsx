import { useParams, Link } from 'react-router-dom';

import { EmptyState } from '@/shared/components/EmptyState';
import { ROUTES } from '@/shared/constants/routes';
import { useEdit } from '@/shared/hooks/useEdits';

import { EditSummary } from '@/features/edit-inspector/components/EditSummary';
import { DiffViewer } from '@/features/edit-inspector/components/DiffViewer';
import { FieldTaskCard } from '@/features/edit-inspector/components/FieldTaskCard';
import { ConversationThread } from '@/features/conversation/components/ConversationThread';
import { AuditTimeline } from '@/features/audit/components/AuditTimeline';
import { EditorActions } from '@/features/editor/components/EditorActions';
import { ApprovalActions } from '@/features/approval/components/ApprovalActions';
import { FieldForm } from '@/features/operator/components/FieldForm';

export function EditDetailPage() {
  const { editId } = useParams();
  const edit = useEdit(editId);

  if (!edit) {
    return (
      <div className="mx-auto max-w-4xl p-6">
        <EmptyState title="Edit not found" hint="It may have been removed.">
          <Link className="text-accent hover:underline" to={ROUTES.EDITS}>
            ← Back to edits
          </Link>
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-5 p-6">
      <div>
        <Link className="text-xs text-accent hover:underline" to={ROUTES.EDITS}>
          ← All edits
        </Link>
        <h1 className="text-xl font-semibold">{edit.title}</h1>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[1fr_340px]">
        <div className="flex flex-col gap-4">
          <EditSummary edit={edit} />
          <DiffViewer edit={edit} />
          <FieldForm edit={edit} />
          <FieldTaskCard edit={edit} />
          <ConversationThread edit={edit} />
        </div>

        <div className="flex flex-col gap-4">
          <EditorActions edit={edit} />
          <ApprovalActions edit={edit} />
          <AuditTimeline edit={edit} />
        </div>
      </div>
    </div>
  );
}

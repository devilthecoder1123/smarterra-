import { useMemo } from 'react';

import { ROLE } from '@/shared/constants/roles';
import { useEdits } from '@/shared/hooks/useEdits';
import { useCurrentUser } from '@/shared/hooks/useCurrentUser';
import { useTasksByEditId } from '@/shared/hooks/useTask';
import { deriveEditsByAuthor, deriveEditsInvolvingOperator } from '@/store/derive';
import { EditList } from '@/features/edit-inspector/components/EditList';

const SCOPE = {
  [ROLE.ADMIN]: {
    subtitle: 'All edits across the utility.',
    hint: 'No edits have been created yet.',
  },
  [ROLE.EDITOR]: {
    subtitle: 'Edits you have created.',
    hint: 'Create an edit from the map to get started.',
  },
  [ROLE.OPERATOR]: {
    subtitle: 'Edits with field tasks assigned to you.',
    hint: 'No field tasks assigned yet.',
  },
};

export function EditsListPage() {
  const user = useCurrentUser();
  const edits = useEdits();
  const tasksByEditId = useTasksByEditId();

  const visible = useMemo(() => {
    if (user?.role === ROLE.ADMIN) return edits;
    if (user?.role === ROLE.EDITOR) return deriveEditsByAuthor(edits, user.id);
    if (user?.role === ROLE.OPERATOR)
      return deriveEditsInvolvingOperator(edits, tasksByEditId, user.id);
    return [];
  }, [edits, tasksByEditId, user]);

  const scope = SCOPE[user?.role] ?? SCOPE[ROLE.EDITOR];

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 p-6">
      <div>
        <h1 className="text-xl font-semibold">Edits</h1>
        <p className="mt-1 text-slate-500">{scope.subtitle}</p>
      </div>
      <EditList edits={visible} emptyTitle="No edits" emptyHint={scope.hint} />
    </div>
  );
}

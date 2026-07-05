import { Link } from 'react-router-dom';

import { EditStatusBadge } from '@/shared/components/EditStatusBadge';
import { editDetailPath } from '@/shared/constants/routes';
import { getUserById } from '@/shared/data/users';
import { changeCount } from '@/domain/edit/edit';
import { formatRelativeTime } from '@/shared/utils/format';

export function EditRow({ edit }) {
  const author = getUserById(edit.authorId);
  const count = changeCount(edit);

  return (
    <Link
      to={editDetailPath(edit.id)}
      className="flex items-center justify-between gap-3 rounded-md border border-line bg-white p-3 transition-colors hover:border-accent"
    >
      <div className="min-w-0">
        <div className="font-semibold">{edit.title}</div>
        <div className="text-xs text-slate-400">
          {author?.name ?? 'Unknown'} · {count} change{count === 1 ? '' : 's'} ·{' '}
          {formatRelativeTime(edit.updatedAt)}
        </div>
      </div>
      <EditStatusBadge status={edit.status} />
    </Link>
  );
}

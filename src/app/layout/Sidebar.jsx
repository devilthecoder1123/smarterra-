import { useMemo } from 'react';
import { NavLink } from 'react-router-dom';

import { Badge } from '@/shared/components/Badge';
import { ROUTES } from '@/shared/constants/routes';
import { ROLE } from '@/shared/constants/roles';
import { useCurrentUser } from '@/shared/hooks/useCurrentUser';
import { useEdits } from '@/shared/hooks/useEdits';
import { useTasksByEditId } from '@/shared/hooks/useTask';
import { derivePendingEdits, deriveTasksForOperator } from '@/store/derive';

const linkBase =
  'flex items-center justify-between gap-2 rounded-md px-3 py-2 text-[13px] font-medium transition-colors';
const linkClass = ({ isActive }) =>
  `${linkBase} ${isActive ? 'bg-accent-soft text-accent-hover' : 'text-slate-700 hover:bg-surface-sunken'}`;

export function Sidebar() {
  const user = useCurrentUser();
  const edits = useEdits();
  const tasksByEditId = useTasksByEditId();

  const pendingCount = useMemo(() => derivePendingEdits(edits).length, [edits]);
  const openTaskCount = useMemo(
    () => (user ? deriveTasksForOperator(edits, tasksByEditId, user.id).length : 0),
    [edits, tasksByEditId, user],
  );

  if (!user) return null;

  return (
    <nav className="flex flex-col gap-1 overflow-auto border-r border-line bg-white p-3">
      <span className="px-3 pb-1 pt-2 text-2xs font-semibold uppercase tracking-wide text-slate-400">
        Network
      </span>
      <NavLink to={ROUTES.MAP} end className={linkClass}>
        Map &amp; Editor
      </NavLink>
      <NavLink to={ROUTES.EDITS} className={linkClass}>
        Edits
      </NavLink>

      {user.role === ROLE.OPERATOR && (
        <NavLink to={ROUTES.TASKS} className={linkClass}>
          My Tasks
          {openTaskCount > 0 && <Badge intent="warning">{openTaskCount}</Badge>}
        </NavLink>
      )}

      {user.role === ROLE.ADMIN && (
        <NavLink to={ROUTES.APPROVALS} className={linkClass}>
          Approvals
          {pendingCount > 0 && <Badge intent="warning">{pendingCount}</Badge>}
        </NavLink>
      )}
    </nav>
  );
}

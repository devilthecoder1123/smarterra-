import { useNavigate } from 'react-router-dom';
import { SEED_USERS } from '@/shared/data/users';
import { ROLE, ROLE_LABEL, ROLE_DESCRIPTION } from '@/shared/constants/roles';
import { ROUTES } from '@/shared/constants/routes';
import { Badge } from '@/shared/components/Badge';
import { useAuth } from '@/features/authentication/hooks/useAuth';

const ROLE_ORDER = [ROLE.ADMIN, ROLE.EDITOR, ROLE.OPERATOR];
const ROLE_INTENT = { [ROLE.ADMIN]: 'success', [ROLE.EDITOR]: 'info', [ROLE.OPERATOR]: 'warning' };

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSelect = (userId) => {
    login(userId);
    navigate(ROUTES.MAP, { replace: true });
  };

  return (
    <div className="flex min-h-full items-center justify-center bg-slate-900 p-6">
      <div className="flex w-full max-w-lg flex-col gap-4 rounded-xl bg-white p-8 shadow-pop">
        <div className="flex items-center gap-3">
          <span className="h-6 w-6 rounded-md bg-gradient-to-br from-teal-400 to-teal-700" />
          <div>
            <h1 className="text-xl font-semibold">SmartTerra</h1>
            <p className="text-slate-500">Water Network Editor — Governance &amp; Approval</p>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          Select a user to sign in. Each role sees and can do only what its permissions allow.
        </p>

        {ROLE_ORDER.map((role) => (
          <div key={role} className="flex flex-col gap-2 border-t border-line pt-3">
            <div className="flex items-center justify-between">
              <span className="text-2xs font-semibold uppercase tracking-wide text-slate-400">
                {ROLE_LABEL[role]}
              </span>
              <Badge intent={ROLE_INTENT[role]}>{ROLE_LABEL[role]}</Badge>
            </div>
            <p className="text-xs text-slate-400">{ROLE_DESCRIPTION[role]}</p>
            <div className="grid grid-cols-2 gap-2">
              {SEED_USERS.filter((u) => u.role === role).map((user) => (
                <button
                  key={user.id}
                  onClick={() => handleSelect(user.id)}
                  className="flex items-center gap-3 rounded-md border border-line bg-white p-3 text-left transition-colors hover:border-accent hover:shadow-panel"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft font-bold text-accent-hover">
                    {user.name.charAt(0)}
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="font-semibold">{user.name}</span>
                    <span className="text-xs text-slate-400">{user.title}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

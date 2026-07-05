import { useNavigate } from 'react-router-dom';

import { Button } from '@/shared/components/Button';
import { Badge } from '@/shared/components/Badge';
import { ROUTES } from '@/shared/constants/routes';
import { ROLE_LABEL } from '@/shared/constants/roles';
import { useAuth } from '@/features/authentication/hooks/useAuth';
import { useUiStore } from '@/store/uiStore';

const ROLE_INTENT = { ADMIN: 'success', EDITOR: 'info', OPERATOR: 'warning' };

export function TopBar() {
  const { user, logout } = useAuth();
  const resetWorkspace = useUiStore((s) => s.resetWorkspace);
  const navigate = useNavigate();

  const handleSwitch = () => {
    logout();
    resetWorkspace();
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return (
    <header className="flex items-center justify-between gap-4 bg-slate-900 px-5 text-white">
      <div className="flex items-center gap-2 font-semibold tracking-wide">
        <span className="h-[22px] w-[22px] rounded-md bg-gradient-to-br from-teal-400 to-teal-700" />
        SmartTerra
      </div>
      {user && (
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end leading-tight">
            <span className="font-semibold">{user.name}</span>
            <span className="text-xs text-slate-400">{user.title}</span>
          </div>
          <Badge intent={ROLE_INTENT[user.role]}>{ROLE_LABEL[user.role]}</Badge>
          <Button variant="secondary" size="sm" onClick={handleSwitch}>
            Switch user
          </Button>
        </div>
      )}
    </header>
  );
}

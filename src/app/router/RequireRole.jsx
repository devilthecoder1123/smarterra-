import { Navigate, Outlet } from 'react-router-dom';
import { ROUTES } from '@/shared/constants/routes';
import { useCurrentUser } from '@/shared/hooks/useCurrentUser';

export function RequireRole({ roles }) {
  const user = useCurrentUser();

  if (!user || !roles.includes(user.role)) {
    return <Navigate to={ROUTES.MAP} replace />;
  }
  return <Outlet />;
}

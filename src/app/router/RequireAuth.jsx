import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { ROUTES } from '@/shared/constants/routes';
import { useCurrentUser } from '@/shared/hooks/useCurrentUser';

export function RequireAuth() {
  const user = useCurrentUser();
  const location = useLocation();

  if (!user) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
}

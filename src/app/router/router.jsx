import { lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';

import { ROUTES } from '@/shared/constants/routes';
import { ROLE } from '@/shared/constants/roles';
import { AppShell } from '@/app/layout/AppShell';
import { RequireAuth } from '@/app/router/RequireAuth';
import { RequireRole } from '@/app/router/RequireRole';

const named = (loader, name) => lazy(() => loader().then((m) => ({ default: m[name] })));

const LoginPage = named(
  () => import('@/features/authentication/components/LoginPage'),
  'LoginPage',
);
const MapWorkspacePage = named(
  () => import('@/features/network-map/pages/MapWorkspacePage'),
  'MapWorkspacePage',
);
const EditsListPage = named(
  () => import('@/features/edit-inspector/pages/EditsListPage'),
  'EditsListPage',
);
const EditDetailPage = named(
  () => import('@/features/edit-inspector/pages/EditDetailPage'),
  'EditDetailPage',
);
const TasksPage = named(() => import('@/features/operator/pages/TasksPage'), 'TasksPage');
const ApprovalsPage = named(
  () => import('@/features/approval/pages/ApprovalsPage'),
  'ApprovalsPage',
);

export const router = createBrowserRouter([
  { path: ROUTES.LOGIN, element: <LoginPage /> },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <AppShell />,
        children: [
          { index: true, element: <MapWorkspacePage /> },
          { path: 'edits', element: <EditsListPage /> },
          { path: 'edits/:editId', element: <EditDetailPage /> },
          {
            element: <RequireRole roles={[ROLE.OPERATOR]} />,
            children: [{ path: 'tasks', element: <TasksPage /> }],
          },
          {
            element: <RequireRole roles={[ROLE.ADMIN]} />,
            children: [{ path: 'approvals', element: <ApprovalsPage /> }],
          },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to={ROUTES.MAP} replace /> },
]);

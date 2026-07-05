import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { TopBar } from '@/app/layout/TopBar';
import { Sidebar } from '@/app/layout/Sidebar';
import { Toaster } from '@/shared/feedback/Toaster';
import { EmptyState } from '@/shared/components/EmptyState';

export function AppShell() {
  return (
    <div className="grid h-full grid-rows-[56px_1fr]">
      <TopBar />
      <div className="grid min-h-0 grid-cols-[240px_1fr]">
        <Sidebar />
        <main className="min-w-0 overflow-auto">
          <Suspense fallback={<EmptyState hint="Loading…" />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
      <Toaster />
    </div>
  );
}

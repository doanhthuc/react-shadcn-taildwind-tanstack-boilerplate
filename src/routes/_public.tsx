import { useEffect } from 'react';

import { Outlet, createFileRoute, useNavigate } from '@tanstack/react-router';

import { redirectIfAuthenticated } from '@/modules/auth/utils';
import { useAuthStore } from '@/modules/auth/stores';

export const Route = createFileRoute('/_public')({
  beforeLoad: () => {
    redirectIfAuthenticated();
  },
  component: PublicLayout,
});

function PublicLayout() {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: '/' });
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="h-screen overflow-hidden bg-background text-foreground">
      <main className="h-full w-full overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
}

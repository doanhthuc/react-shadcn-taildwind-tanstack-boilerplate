import { useEffect } from 'react';

import { Outlet, createFileRoute, useNavigate } from '@tanstack/react-router';

import { requireAuth } from '@/modules/auth/utils';
import { useAuthStore } from '@/modules/auth/stores';
import { Sidebar } from '@/shared/components';
import { SplashScreen } from '@/shared/components/SplashScreen';

export const Route = createFileRoute('/_private')({
  beforeLoad: () => {
    requireAuth();
  },
  component: PrivateLayout,
  pendingComponent: SplashScreen,
  // loader: async () => {
  //   await new Promise((resolve) => setTimeout(resolve, 3000));
  // },
});

function PrivateLayout() {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: '/signin' });
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar />
      <main className="min-h-screen flex-1 overflow-auto px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}

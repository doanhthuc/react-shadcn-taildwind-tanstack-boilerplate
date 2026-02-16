import { useEffect } from 'react';

import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { RouterProvider, createRouter } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';

import { bootstrapAuthStrategies } from '@/modules/auth/config';
import { queryClient } from '@/shared/constants';
import { ErrorBoundary } from 'react-error-boundary';
import { ErrorFallback } from '@/shared/components';
import { initTheme } from '@/shared/theme';
import { Toaster } from '@/components/ui';
import { GlobalShortcuts, ShortcutsProvider } from '@/modules/shortcuts';

import { routeTree } from '@/routeTree.gen';
import { RouteErrorFallback } from '@/routes/-components';

const router = createRouter({
  routeTree,
  defaultErrorComponent: RouteErrorFallback,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export function App() {
  useEffect(() => {
    bootstrapAuthStrategies();
    initTheme();
  }, []);

  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <QueryClientProvider client={queryClient}>
        <ShortcutsProvider>
          <RouterProvider router={router} />
          <GlobalShortcuts />
          <Toaster />
        </ShortcutsProvider>
        {import.meta.env.DEV ? (
          <TanStackRouterDevtools router={router} position="bottom-right" />
        ) : null}
        {import.meta.env.DEV ? <ReactQueryDevtools initialIsOpen={false} /> : null}
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

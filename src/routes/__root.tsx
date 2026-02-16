import { Outlet, createRootRoute } from '@tanstack/react-router';

import { NotFoundPage, RouteErrorFallback } from '@/routes/-components';

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
  errorComponent: RouteErrorFallback,
});

function RootLayout() {
  return <Outlet />;
}

import type { ReactNode } from 'react';
import type { Permission } from '../types';
import { useRbacStore } from '../stores';
import { AccessDenied } from './AccessDenied';

type PermissionGuardProps = {
  permission: Permission | Permission[];
  mode?: 'all' | 'any';
  children: ReactNode;
  fallback?: ReactNode;
  silent?: boolean;
};

/**
 * Declarative RBAC guard component.
 *
 * @example Show content only when user can read analytics
 * ```tsx
 * <PermissionGuard permission="analytics:read">
 *   <AnalyticsPanel />
 * </PermissionGuard>
 * ```
 *
 * @example Hide a button silently when user lacks write permission
 * ```tsx
 * <PermissionGuard permission="users:write" silent>
 *   <Button>Delete User</Button>
 * </PermissionGuard>
 * ```
 *
 * @example Require multiple permissions
 * ```tsx
 * <PermissionGuard permission={['users:read', 'users:write']} mode="all">
 *   <UserManagement />
 * </PermissionGuard>
 * ```
 */
export function PermissionGuard({
  permission,
  mode = 'all',
  children,
  fallback,
  silent = false,
}: PermissionGuardProps) {
  const canAll = useRbacStore((s) => s.canAll);
  const canAny = useRbacStore((s) => s.canAny);

  const permissions = Array.isArray(permission) ? permission : [permission];
  const allowed = mode === 'all' ? canAll(permissions) : canAny(permissions);

  if (allowed) {
    return children;
  }

  if (silent) {
    return null;
  }

  return fallback ?? <AccessDenied />;
}

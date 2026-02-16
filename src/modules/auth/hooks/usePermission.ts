import { useRbacStore } from '../stores';
import type { Permission } from '../types';

export function usePermission(permission: Permission): boolean {
  return useRbacStore((s) => s.can(permission));
}

export function usePermissions(
  permissions: readonly Permission[],
  mode: 'all' | 'any' = 'all'
): boolean {
  return useRbacStore((s) => (mode === 'all' ? s.canAll(permissions) : s.canAny(permissions)));
}

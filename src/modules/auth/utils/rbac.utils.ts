import type { Permission, Role } from '../types';
import { ROLE_PERMISSIONS } from '../config';

export function getPermissionsForRole(role: Role): readonly Permission[] {
  return ROLE_PERMISSIONS[role] ?? [];
}

export function hasPermission(granted: readonly Permission[], required: Permission): boolean {
  return granted.includes(required);
}

export function hasAllPermissions(
  granted: readonly Permission[],
  required: readonly Permission[]
): boolean {
  return required.every((p) => granted.includes(p));
}

export function hasAnyPermission(
  granted: readonly Permission[],
  required: readonly Permission[]
): boolean {
  return required.some((p) => granted.includes(p));
}

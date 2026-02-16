import { redirect } from '@tanstack/react-router';

import { getAuthState, getRbacState } from '../stores';
import type { Permission } from '../types';

export function requireAuth() {
  const { isAuthenticated } = getAuthState();
  if (!isAuthenticated) {
    throw redirect({
      to: '/login',
    });
  }
}

export function redirectIfAuthenticated() {
  const { isAuthenticated } = getAuthState();
  if (isAuthenticated) {
    throw redirect({
      to: '/',
    });
  }
}

export function requirePermission(permission: Permission) {
  requireAuth();
  const { can } = getRbacState();
  if (!can(permission)) {
    throw redirect({ to: '/' });
  }
}

export function requireAllPermissions(permissions: Permission[]) {
  requireAuth();
  const { canAll } = getRbacState();
  if (!canAll(permissions)) {
    throw redirect({ to: '/' });
  }
}

export function requireAnyPermission(permissions: Permission[]) {
  requireAuth();
  const { canAny } = getRbacState();
  if (!canAny(permissions)) {
    throw redirect({ to: '/' });
  }
}

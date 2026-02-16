import type { ReactNode } from 'react';
import type { Role } from '../types';
import { useRole } from '../hooks';
import { AccessDenied } from './AccessDenied';

type RoleGuardProps = {
  roles: Role | Role[];
  children: ReactNode;
  fallback?: ReactNode;
  silent?: boolean;
};

export function RoleGuard({ roles, children, fallback, silent = false }: RoleGuardProps) {
  const { role } = useRole();

  const allowed = Array.isArray(roles) ? roles.includes(role!) : role === roles;

  if (allowed) {
    return children;
  }

  if (silent) {
    return null;
  }

  return fallback ?? <AccessDenied />;
}

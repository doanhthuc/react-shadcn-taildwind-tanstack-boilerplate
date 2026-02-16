import { useRbacStore } from '../stores';
import type { Role } from '../types';

export function useRole() {
  const role = useRbacStore((s) => s.role);

  const isRole = (expected: Role) => role === expected;

  return { role, isRole } as const;
}

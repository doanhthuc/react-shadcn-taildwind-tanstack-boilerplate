import { create } from 'zustand';

import type { Permission, Role } from '../types';
import {
  getPermissionsForRole,
  hasAllPermissions,
  hasAnyPermission,
  hasPermission,
} from '../utils';

export type RbacState = {
  role: Role | null;
  permissions: readonly Permission[];
  setRole: (role: Role) => void;
  clearRole: () => void;
  can: (permission: Permission) => boolean;
  canAll: (permissions: readonly Permission[]) => boolean;
  canAny: (permissions: readonly Permission[]) => boolean;
};

export const useRbacStore = create<RbacState>((set, get) => ({
  role: null,
  permissions: [],

  setRole: (role) => {
    const permissions = getPermissionsForRole(role);
    set({ role, permissions });
  },

  clearRole: () => {
    set({ role: null, permissions: [] });
  },

  can: (permission) => {
    return hasPermission(get().permissions, permission);
  },

  canAll: (permissions) => {
    return hasAllPermissions(get().permissions, permissions);
  },

  canAny: (permissions) => {
    return hasAnyPermission(get().permissions, permissions);
  },
}));

export function getRbacState() {
  return useRbacStore.getState();
}

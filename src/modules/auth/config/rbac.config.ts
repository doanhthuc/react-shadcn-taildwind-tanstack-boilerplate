import { PERMISSIONS } from '@/modules/auth/types';
import { type RolePermissionMap } from '../types';

export const ROLE_PERMISSIONS: RolePermissionMap = {
  admin: Object.values(PERMISSIONS),

  manager: [
    PERMISSIONS.DASHBOARD_READ,
    PERMISSIONS.ANALYTICS_READ,
    PERMISSIONS.USERS_READ,
    PERMISSIONS.USERS_WRITE,
    PERMISSIONS.SETTINGS_READ,
    PERMISSIONS.SECURITY_READ,
  ],

  analyst: [PERMISSIONS.DASHBOARD_READ, PERMISSIONS.ANALYTICS_READ],

  viewer: [PERMISSIONS.DASHBOARD_READ],
} as const;

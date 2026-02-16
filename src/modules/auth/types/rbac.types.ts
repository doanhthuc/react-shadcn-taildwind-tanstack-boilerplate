export const PERMISSIONS = {
  DASHBOARD_READ: 'dashboard:read',

  ANALYTICS_READ: 'analytics:read',

  USERS_READ: 'users:read',
  USERS_WRITE: 'users:write',
  USERS_DELETE: 'users:delete',

  SETTINGS_READ: 'settings:read',
  SETTINGS_WRITE: 'settings:write',

  SECURITY_READ: 'security:read',
  SECURITY_WRITE: 'security:write',
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  ANALYST: 'analyst',
  VIEWER: 'viewer',
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export type RolePermissionMap = Record<Role, readonly Permission[]>;

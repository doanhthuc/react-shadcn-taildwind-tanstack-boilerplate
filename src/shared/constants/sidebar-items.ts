import { LayoutDashboard, LineChart, Settings, Shield, Users } from 'lucide-react';

import { PERMISSIONS, type Permission } from '@/modules/auth';

export type SidebarItem = {
  id: string;
  labelKey: string;
  to?: string;
  icon: React.ComponentType<{ className?: string }>;
  requiredPermission?: Permission;
  children?: Array<{
    id: string;
    labelKey: string;
    to?: string;
    requiredPermission?: Permission;
  }>;
};

export const sidebarItems: SidebarItem[] = [
  {
    id: 'overview',
    labelKey: 'sidebar.overview',
    to: '/',
    icon: LayoutDashboard,
    requiredPermission: PERMISSIONS.DASHBOARD_READ,
  },
  {
    id: 'analytics',
    labelKey: 'sidebar.analytics',
    icon: LineChart,
    requiredPermission: PERMISSIONS.ANALYTICS_READ,
    children: [
      {
        id: 'reports',
        labelKey: 'sidebar.reports',
        to: '/reports',
        requiredPermission: PERMISSIONS.ANALYTICS_READ,
      },
      {
        id: 'insights',
        labelKey: 'sidebar.insights',
        to: '/insights',
        requiredPermission: PERMISSIONS.ANALYTICS_READ,
      },
    ],
  },
  {
    id: 'users',
    labelKey: 'sidebar.users',
    to: '/users',
    icon: Users,
    requiredPermission: PERMISSIONS.USERS_READ,
  },
  {
    id: 'settings',
    labelKey: 'sidebar.settings',
    to: '/settings',
    icon: Settings,
    requiredPermission: PERMISSIONS.SETTINGS_READ,
  },
  {
    id: 'security',
    labelKey: 'sidebar.security',
    to: '/security',
    icon: Shield,
    requiredPermission: PERMISSIONS.SECURITY_READ,
  },
];

import { useMemo, useState } from 'react';

import { Link, useRouterState } from '@tanstack/react-router';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { sidebarItems } from '@/shared/constants';
import { UserMenu } from '@/shared/components';
import { cn } from '@/shared/utils';
import { useRbacStore } from '@/modules/auth/stores';

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    analytics: true,
  });
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { t } = useTranslation('common');

  const can = useRbacStore((s) => s.can);

  const visibleItems = useMemo(() => {
    return sidebarItems
      .filter((item) => !item.requiredPermission || can(item.requiredPermission))
      .map((item) => ({
        ...item,
        children: item.children?.filter(
          (child) => !child.requiredPermission || can(child.requiredPermission)
        ),
      }));
  }, [can]);

  const toggle = () => {
    setCollapsed((prev) => !prev);
  };

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <aside
      className={cn(
        'flex h-screen shrink-0 flex-col border-r border-border bg-card transition-[width] duration-300',
        collapsed ? 'w-20' : 'w-64'
      )}
      style={{ willChange: 'width' }}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <span className="text-sm font-semibold">PD</span>
          </div>
        </div>
        <button
          type="button"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-muted"
          onClick={toggle}
          aria-label={t('sidebar.toggle')}
        >
          <ChevronRight
            className={cn('h-4 w-4 transition-transform', !collapsed && 'rotate-180')}
          />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-2">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.to ? pathname === item.to : false;
            const isGroup = Boolean(item.children?.length);
            const isOpen = openGroups[item.id] ?? false;

            return (
              <li key={item.id}>
                <div className="flex flex-col">
                  {item.to ? (
                    <Link
                      to={item.to}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition',
                        collapsed && 'justify-center',
                        isActive
                          ? 'bg-muted text-foreground'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      )}
                    >
                      <Icon className={cn('h-4 w-4', isActive && 'text-foreground')} />
                      <span
                        className={cn(
                          'whitespace-nowrap transition-all duration-200',
                          collapsed ? 'w-0 overflow-hidden opacity-0' : 'w-auto opacity-100'
                        )}
                      >
                        {t(item.labelKey)}
                      </span>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => (isGroup ? toggleGroup(item.id) : undefined)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground',
                        collapsed && 'justify-center'
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span
                        className={cn(
                          'whitespace-nowrap transition-all duration-200',
                          collapsed ? 'w-0 overflow-hidden opacity-0' : 'w-auto opacity-100'
                        )}
                      >
                        {t(item.labelKey)}
                      </span>
                      {!collapsed && isGroup && (
                        <ChevronDown
                          className={cn(
                            'ml-auto h-4 w-4 transition-transform',
                            isOpen && 'rotate-180'
                          )}
                        />
                      )}
                    </button>
                  )}
                  {item.children && (
                    <div
                      className={cn(
                        'ml-8 grid transition-[grid-template-rows,opacity] duration-300 ease-in-out',
                        collapsed || !isOpen
                          ? 'grid-rows-[0fr] opacity-0'
                          : 'grid-rows-[1fr] opacity-100'
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="space-y-2">
                          {item.children.map((child) => {
                            const childActive = child.to ? pathname === child.to : false;
                            return child.to ? (
                              <Link
                                key={child.id}
                                to={child.to}
                                className={cn(
                                  'flex items-center gap-2 rounded-md px-2 py-1 text-xs transition',
                                  childActive
                                    ? 'bg-muted text-foreground'
                                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                )}
                              >
                                <ChevronDown className="h-3 w-3" />
                                {t(child.labelKey)}
                              </Link>
                            ) : (
                              <div
                                key={child.id}
                                className="flex items-center gap-2 rounded-md px-2 py-1 text-xs text-muted-foreground"
                              >
                                <ChevronDown className="h-3 w-3" />
                                {t(child.labelKey)}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-border p-4">
        <UserMenu collapsed={collapsed} />
      </div>
    </aside>
  );
}

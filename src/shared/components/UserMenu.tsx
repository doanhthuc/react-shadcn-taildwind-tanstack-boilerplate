import { useMemo } from 'react';

import { LogOut, Moon, Sun } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { Avatar, AvatarFallback } from '@/components/ui';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui';
import { useAuthStore } from '@/modules/auth/stores';
import { useThemeStore } from '@/shared/theme';
import { supportedLanguages } from '@/i18n';

export function UserMenu({ collapsed = false }: { collapsed?: boolean }) {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation('common');
  const session = useAuthStore((state) => state.session);
  const signOut = useAuthStore((state) => state.signOut);
  const mode = useThemeStore((state) => state.mode);
  const setMode = useThemeStore((state) => state.setMode);

  const user = useMemo(() => {
    if (!session) return null;
    const name = session.user.name ?? t('userMenu.userFallback');
    const email = session.user.email ?? t('userMenu.emailFallback');
    const initials = name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    return { name, email, initials };
  }, [session, t]);

  const resolvedLanguage = i18n.resolvedLanguage ?? i18n.language ?? 'en';

  const trigger = collapsed ? (
    <Avatar>
      <AvatarFallback>{user?.initials ?? 'U'}</AvatarFallback>
    </Avatar>
  ) : (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarFallback>{user?.initials ?? 'U'}</AvatarFallback>
      </Avatar>
      <div>
        <p className="text-sm font-semibold text-foreground">
          {user?.name ?? t('userMenu.userFallback')}
        </p>
        <p className="text-xs text-muted-foreground">
          {user?.email ?? t('userMenu.emailFallback')}
        </p>
      </div>
    </div>
  );

  const handleSignOut = () => {
    signOut();
    navigate({ to: '/login' });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={
          collapsed
            ? 'flex w-full items-center justify-center rounded-lg px-3 py-2 text-left text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground'
            : 'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground'
        }
      >
        {trigger}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64" align="end" side="top" sideOffset={12}>
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>{user?.initials ?? 'U'}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-semibold">{user?.name ?? t('userMenu.userFallback')}</p>
                <p className="text-xs text-muted-foreground">
                  {user?.email ?? t('userMenu.emailFallback')}
                </p>
              </div>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {t('language.label')}
          </DropdownMenuLabel>
          {supportedLanguages.map((lang) => {
            const isActive = resolvedLanguage === lang;
            return (
              <DropdownMenuItem
                key={lang}
                onClick={() => i18n.changeLanguage(lang)}
                disabled={isActive}
              >
                {t(`language.${lang}`)}
              </DropdownMenuItem>
            );
          })}
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setMode('light')}>
            <Sun className="h-4 w-4" />
            {t('userMenu.lightTheme')}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setMode('dark')}>
            <Moon className="h-4 w-4" />
            {t('userMenu.darkTheme')}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleSignOut}>
            <LogOut className="h-4 w-4" />
            {t('userMenu.signOut')}
          </DropdownMenuItem>
          <div className="px-2 pt-2 text-xs text-muted-foreground">
            {t('userMenu.currentTheme', { theme: t(`theme.${mode}`) })}
          </div>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

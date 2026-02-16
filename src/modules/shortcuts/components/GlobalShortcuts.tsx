import { useEffect } from 'react';

import { toast } from '@/components/ui';
import { useThemeStore } from '@/shared/theme';

import { useShortcut } from '../hooks/useShortcut';

export function GlobalShortcuts() {
  const toggleTheme = useThemeStore((state) => state.toggle);

  useShortcut({
    keys: 'mod+shift+t',
    scope: 'global',
    description: 'Toggle theme',
    handler: () => {
      toggleTheme();
    },
  });

  useShortcut({
    keys: 'mod+/',
    scope: 'global',
    description: 'Show help toast',
    handler: () => {
      toast.message('Shortcuts enabled', {
        description: 'Use Mod+Shift+T to toggle theme.',
      });
    },
  });

  useEffect(() => {
    return () => undefined;
  }, []);

  return null;
}

import { useEffect } from 'react';

import type { ShortcutScope as ShortcutScopeType } from '../types/shortcuts.types';
import { useShortcutsContext } from '../contexts/ShortcutsProvider';

type ShortcutScopeProps = {
  name: ShortcutScopeType | ShortcutScopeType[];
  active?: boolean;
  children: React.ReactNode;
};

export function ShortcutScope({ name, active = true, children }: ShortcutScopeProps) {
  const { addScope, removeScope } = useShortcutsContext();

  useEffect(() => {
    if (!active) return;
    const scopes = Array.isArray(name) ? name : [name];
    scopes.forEach((scope) => addScope(scope));

    return () => {
      scopes.forEach((scope) => removeScope(scope));
    };
  }, [active, addScope, removeScope, name]);

  return children;
}

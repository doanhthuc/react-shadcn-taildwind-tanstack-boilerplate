import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react';

import type { ShortcutConfig, ShortcutRegistration, ShortcutScope } from '../types/shortcuts.types';
import {
  isEditableTarget,
  matchesShortcut,
  parseShortcut,
  resolveScopes,
} from '../utils/shortcuts.utils';

type ShortcutsContextValue = {
  register: (config: ShortcutConfig) => () => void;
  addScope: (scope: ShortcutScope) => void;
  removeScope: (scope: ShortcutScope) => void;
};

const ShortcutsContext = createContext<ShortcutsContextValue | null>(null);

export function ShortcutsProvider({ children }: { children: React.ReactNode }) {
  const registrationsRef = useRef<Map<string, ShortcutRegistration>>(new Map());
  const scopesRef = useRef<Map<ShortcutScope, number>>(new Map());

  const getActiveScopes = useCallback(() => {
    const active = new Set<ShortcutScope>(['global']);
    scopesRef.current.forEach((count, scope) => {
      if (count > 0) {
        active.add(scope);
      }
    });
    return active;
  }, []);

  const register = useCallback((config: ShortcutConfig) => {
    const id = crypto.randomUUID();
    const combos = (Array.isArray(config.keys) ? config.keys : [config.keys]).map(parseShortcut);
    const scopes = resolveScopes(config.scope);
    const entry: ShortcutRegistration = {
      id,
      combos,
      description: config.description,
      scopes,
      allowInInputs: Boolean(config.allowInInputs),
      preventDefault: config.preventDefault ?? true,
      priority: config.priority ?? 0,
      when: config.when,
      handler: config.handler,
    };

    registrationsRef.current.set(id, entry);

    return () => {
      registrationsRef.current.delete(id);
    };
  }, []);

  const addScope = useCallback((scope: ShortcutScope) => {
    const current = scopesRef.current.get(scope) ?? 0;
    scopesRef.current.set(scope, current + 1);
  }, []);

  const removeScope = useCallback((scope: ShortcutScope) => {
    const current = scopesRef.current.get(scope) ?? 0;
    if (current <= 1) {
      scopesRef.current.delete(scope);
      return;
    }
    scopesRef.current.set(scope, current - 1);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const activeScopes = getActiveScopes();
      if (isEditableTarget(event.target)) {
        return;
      }

      const matches: ShortcutRegistration[] = [];

      registrationsRef.current.forEach((registration) => {
        if (!registration.scopes.some((scope) => activeScopes.has(scope))) return;
        if (registration.when && !registration.when()) return;

        const matched = registration.combos.some((combo) => matchesShortcut(combo, event));
        if (matched) {
          matches.push(registration);
        }
      });

      if (!matches.length) return;

      matches.sort((a, b) => b.priority - a.priority);
      const winner = matches[0];

      if (!winner.allowInInputs && isEditableTarget(event.target)) {
        return;
      }

      if (winner.preventDefault) {
        event.preventDefault();
      }

      winner.handler(event);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [getActiveScopes]);

  const value = useMemo(
    () => ({
      register,
      addScope,
      removeScope,
    }),
    [register, addScope, removeScope]
  );

  return <ShortcutsContext.Provider value={value}>{children}</ShortcutsContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useShortcutsContext() {
  const context = useContext(ShortcutsContext);
  if (!context) {
    throw new Error('ShortcutsProvider is missing in the component tree.');
  }
  return context;
}

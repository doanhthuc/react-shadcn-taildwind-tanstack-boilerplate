import { useEffect, useMemo, useRef } from 'react';

import type { ShortcutConfig } from '../types/shortcuts.types';
import { useShortcutsContext } from '../contexts/ShortcutsProvider';

export function useShortcut(config: ShortcutConfig) {
  const { register } = useShortcutsContext();
  const handlerRef = useRef(config.handler);

  useEffect(() => {
    handlerRef.current = config.handler;
  }, [config.handler]);

  const stableConfig = useMemo(
    () => ({
      keys: config.keys,
      description: config.description,
      scope: config.scope,
      enabled: config.enabled,
      allowInInputs: config.allowInInputs,
      preventDefault: config.preventDefault,
      priority: config.priority,
      when: config.when,
      handler: (event: KeyboardEvent) => handlerRef.current(event),
    }),
    [
      config.keys,
      config.description,
      config.scope,
      config.enabled,
      config.allowInInputs,
      config.preventDefault,
      config.priority,
      config.when,
    ]
  );

  useEffect(() => {
    if (config.enabled === false) {
      return;
    }

    return register(stableConfig);
  }, [config.enabled, register, stableConfig]);
}

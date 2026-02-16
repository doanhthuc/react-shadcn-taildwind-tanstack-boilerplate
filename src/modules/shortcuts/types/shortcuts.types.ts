export type ShortcutScope = 'global' | (string & {});

export type ShortcutConfig = {
  keys: string | string[];
  description?: string;
  scope?: ShortcutScope | ShortcutScope[];
  enabled?: boolean;
  allowInInputs?: boolean;
  preventDefault?: boolean;
  priority?: number;
  when?: () => boolean;
  handler: (event: KeyboardEvent) => void;
};

export type ShortcutRegistration = {
  id: string;
  combos: ParsedShortcut[];
  description?: string;
  scopes: ShortcutScope[];
  allowInInputs: boolean;
  preventDefault: boolean;
  priority: number;
  when?: () => boolean;
  handler: (event: KeyboardEvent) => void;
};

export type ParsedShortcut = {
  key: string;
  alt: boolean;
  ctrl: boolean;
  shift: boolean;
  meta: boolean;
  mod: boolean;
};

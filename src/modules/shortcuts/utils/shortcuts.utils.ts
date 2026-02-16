import type { ParsedShortcut, ShortcutScope } from '../types/shortcuts.types';

type ParseResult = ParsedShortcut;

const MOD_ALIAS = new Set(['mod', 'cmd', 'command']);
const CTRL_ALIAS = new Set(['ctrl', 'control']);
const META_ALIAS = new Set(['meta', 'win', 'super']);
const ALT_ALIAS = new Set(['alt', 'option']);

const KEY_ALIASES: Record<string, string> = {
  esc: 'escape',
  escape: 'escape',
  space: ' ',
  spacebar: ' ',
  enter: 'enter',
  return: 'enter',
  tab: 'tab',
  backspace: 'backspace',
  delete: 'delete',
  del: 'delete',
  up: 'arrowup',
  down: 'arrowdown',
  left: 'arrowleft',
  right: 'arrowright',
};

export function parseShortcut(combo: string): ParseResult {
  const parts = combo
    .split('+')
    .map((part) => part.trim().toLowerCase())
    .filter(Boolean);

  const parsed: ParsedShortcut = {
    key: '',
    alt: false,
    ctrl: false,
    shift: false,
    meta: false,
    mod: false,
  };

  for (const part of parts) {
    if (MOD_ALIAS.has(part)) {
      parsed.mod = true;
      continue;
    }

    if (CTRL_ALIAS.has(part)) {
      parsed.ctrl = true;
      continue;
    }

    if (META_ALIAS.has(part)) {
      parsed.meta = true;
      continue;
    }

    if (ALT_ALIAS.has(part)) {
      parsed.alt = true;
      continue;
    }

    if (part === 'shift') {
      parsed.shift = true;
      continue;
    }

    parsed.key = normalizeKey(part);
  }

  return parsed;
}

export function normalizeKey(key: string): string {
  const lower = key.toLowerCase();
  if (KEY_ALIASES[lower]) {
    return KEY_ALIASES[lower];
  }
  return lower;
}

export function matchesShortcut(shortcut: ParsedShortcut, event: KeyboardEvent): boolean {
  const key = normalizeKey(event.key);

  if (shortcut.key && key !== shortcut.key) {
    return false;
  }

  if (shortcut.alt && !event.altKey) return false;
  if (shortcut.shift && !event.shiftKey) return false;
  if (shortcut.ctrl && !event.ctrlKey) return false;
  if (shortcut.meta && !event.metaKey) return false;
  if (shortcut.mod && !(event.metaKey || event.ctrlKey)) return false;

  return true;
}

export function resolveScopes(scope?: ShortcutScope | ShortcutScope[]): ShortcutScope[] {
  if (!scope) return ['global'];
  return Array.isArray(scope) ? scope : [scope];
}

export function isEditableTarget(target: EventTarget | null): boolean {
  if (!target || !(target instanceof HTMLElement)) return false;
  const tagName = target.tagName.toLowerCase();
  if (target.isContentEditable) return true;
  return tagName === 'input' || tagName === 'textarea' || tagName === 'select';
}

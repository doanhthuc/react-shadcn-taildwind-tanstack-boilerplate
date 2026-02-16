import { lazy, type ComponentType } from 'react';

export function lazyWithRetry<T extends ComponentType<Record<string, unknown>>>(
  importFn: () => Promise<{ default: T }>,
  retries = 3,
  interval = 1000
): React.LazyExoticComponent<T> {
  return lazy(async () => {
    for (let i = 0; i < retries; i++) {
      try {
        return await importFn();
      } catch (error) {
        if (i === retries - 1) {
          throw error;
        }
        await new Promise((resolve) => setTimeout(resolve, interval));
        console.warn(`Retrying lazy load (attempt ${i + 2}/${retries})...`);
      }
    }

    throw new Error('Failed to load component after retries');
  });
}

export function preloadComponent<T extends ComponentType<Record<string, unknown>>>(
  lazyComponent: React.LazyExoticComponent<T>
): void {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const componentModule = (lazyComponent as any)._payload;
  if (componentModule && typeof componentModule._result === 'function') {
    componentModule._result();
  }
}

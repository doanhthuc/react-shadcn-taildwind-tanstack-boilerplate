/**
 * Route preloading utilities
 * Intelligently preload routes based on user behavior
 */

import { useEffect } from 'react';

/**
 * Preload a route when user hovers over a link
 * Use this with Link components for instant navigation
 */
export function usePreloadOnHover(
  preloadFn: () => Promise<unknown>,
  enabled = true
): {
  onMouseEnter: () => void;
  onTouchStart: () => void;
} {
  let hasPreloaded = false;

  const preload = () => {
    if (!enabled || hasPreloaded) return;
    hasPreloaded = true;
    preloadFn().catch(console.error);
  };

  return {
    onMouseEnter: preload,
    onTouchStart: preload,
  };
}

/**
 * Preload route after a delay (idle time)
 * Useful for preloading likely next routes
 */
export function usePreloadOnIdle(
  preloadFn: () => Promise<unknown>,
  delay = 2000,
  enabled = true
): void {
  useEffect(() => {
    if (!enabled) return;

    // Use requestIdleCallback if available, otherwise setTimeout
    const schedulePreload = (callback: () => void, timeout: number) => {
      if ('requestIdleCallback' in window) {
        return window.requestIdleCallback(callback, { timeout });
      }
      return setTimeout(callback, timeout) as unknown as number;
    };

    const cancelPreload = (id: number) => {
      if ('cancelIdleCallback' in window) {
        window.cancelIdleCallback(id);
      } else {
        clearTimeout(id);
      }
    };

    const id = schedulePreload(() => {
      preloadFn().catch(console.error);
    }, delay);

    return () => cancelPreload(id);
  }, [preloadFn, delay, enabled]);
}

/**
 * Preload route based on viewport visibility
 * Preloads when element enters viewport
 */
export function usePreloadOnVisible(
  preloadFn: () => Promise<unknown>,
  elementRef: React.RefObject<HTMLElement>,
  enabled = true
): void {
  useEffect(() => {
    if (!enabled || !elementRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            preloadFn().catch(console.error);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(elementRef.current);

    return () => observer.disconnect();
  }, [preloadFn, elementRef, enabled]);
}

/**
 * Preload multiple routes in order of priority
 * Useful for preloading navigation items
 */
export function preloadRoutes(
  routes: Array<{ path: string; preload: () => Promise<unknown>; priority?: number }>,
  delay = 1000
): void {
  // Sort by priority (higher first)
  const sorted = [...routes].sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));

  // Preload with staggered delays
  sorted.forEach((route, index) => {
    setTimeout(() => {
      route.preload().catch((error) => {
        console.error(`Failed to preload route ${route.path}:`, error);
      });
    }, delay * index);
  });
}

/**
 * Prefetch data for a route
 * Works with TanStack Query
 */
export function prefetchRouteData<T>(
  queryClient: { prefetchQuery: (options: unknown) => Promise<T> },
  queryKey: unknown[],
  queryFn: () => Promise<T>,
  options?: { staleTime?: number }
): Promise<void> {
  return queryClient
    .prefetchQuery({
      queryKey,
      queryFn,
      staleTime: options?.staleTime ?? 5 * 60 * 1000, // 5 minutes
    })
    .then(() => undefined)
    .catch(console.error);
}

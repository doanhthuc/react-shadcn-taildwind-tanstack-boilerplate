/**
 * Performance monitoring utilities for production
 * Tracks Core Web Vitals and sends to analytics
 */

interface PerformanceMetric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  delta: number;
  id: string;
}

type AnalyticsCallback = (metric: PerformanceMetric) => void;

/**
 * Send performance metrics to your analytics service
 * Replace with your actual analytics implementation
 */
function sendToAnalytics(metric: PerformanceMetric): void {
  // Example: Google Analytics 4
  if (window.gtag) {
    window.gtag('event', metric.name, {
      value: Math.round(metric.value),
      metric_rating: metric.rating,
      metric_delta: Math.round(metric.delta),
      metric_id: metric.id,
    });
  }

  // Example: Custom analytics endpoint
  if (import.meta.env.PROD && import.meta.env.VITE_ANALYTICS_ENDPOINT) {
    fetch(import.meta.env.VITE_ANALYTICS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'web-vital',
        metric: metric.name,
        value: metric.value,
        rating: metric.rating,
        timestamp: Date.now(),
        url: window.location.href,
        userAgent: navigator.userAgent,
      }),
      keepalive: true,
    }).catch(console.error);
  }

  // Development: Log to console
  if (import.meta.env.DEV) {
    console.log(`[Performance] ${metric.name}:`, {
      value: `${metric.value.toFixed(2)}ms`,
      rating: metric.rating,
    });
  }
}

/**
 * Initialize performance monitoring
 * Call this in your main.tsx after React renders
 */
export async function initPerformanceMonitoring(
  callback: AnalyticsCallback = sendToAnalytics
): Promise<void> {
  // Only run in production or if explicitly enabled
  if (!import.meta.env.PROD && !import.meta.env.VITE_ENABLE_PERFORMANCE_MONITORING) {
    return;
  }

  try {
    // Dynamically import web-vitals to avoid including in dev bundle
    const { onCLS, onINP, onLCP, onFCP, onTTFB } = await import('web-vitals');

    // Cumulative Layout Shift - measures visual stability
    // Good: < 0.1, Needs improvement: 0.1-0.25, Poor: > 0.25
    onCLS(callback);

    // Interaction to Next Paint - measures responsiveness (replaces FID)
    // Good: < 200ms, Needs improvement: 200-500ms, Poor: > 500ms
    onINP(callback);

    // Largest Contentful Paint - measures loading performance
    // Good: < 2.5s, Needs improvement: 2.5-4s, Poor: > 4s
    onLCP(callback);

    // First Contentful Paint - measures perceived load speed
    // Good: < 1.8s, Needs improvement: 1.8-3s, Poor: > 3s
    onFCP(callback);

    // Time to First Byte - measures server response time
    // Good: < 800ms, Needs improvement: 800-1800ms, Poor: > 1800ms
    onTTFB(callback);
  } catch (error) {
    console.error('Failed to initialize performance monitoring:', error);
  }
}

/**
 * Measure custom performance marks
 * Useful for tracking specific operations
 */
export function measurePerformance(
  name: string,
  startMark: string,
  endMark: string
): number | null {
  try {
    if (!performance.measure) return null;

    const measure = performance.measure(name, startMark, endMark);
    const duration = measure.duration;

    if (import.meta.env.DEV) {
      console.log(`[Performance] ${name}: ${duration.toFixed(2)}ms`);
    }

    return duration;
  } catch (error) {
    console.error('Performance measurement failed:', error);
    return null;
  }
}

/**
 * Create a performance mark
 */
export function markPerformance(name: string): void {
  try {
    performance.mark(name);
  } catch (error) {
    console.error('Performance mark failed:', error);
  }
}

/**
 * Get navigation timing metrics
 */
export function getNavigationMetrics(): Record<string, number> | null {
  try {
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;

    if (!navigation) return null;

    return {
      // DNS lookup time
      dns: navigation.domainLookupEnd - navigation.domainLookupStart,
      // TCP connection time
      tcp: navigation.connectEnd - navigation.connectStart,
      // Request time (TTFB)
      request: navigation.responseStart - navigation.requestStart,
      // Response time
      response: navigation.responseEnd - navigation.responseStart,
      // DOM processing time
      domProcessing: navigation.domComplete - navigation.domInteractive,
      // Total page load time
      load: navigation.loadEventEnd - navigation.fetchStart,
    };
  } catch (error) {
    console.error('Failed to get navigation metrics:', error);
    return null;
  }
}

/**
 * Get resource timing metrics
 * Useful for identifying slow resources
 */
export function getResourceMetrics(
  type?: 'script' | 'css' | 'img' | 'fetch'
): Array<{ name: string; duration: number }> {
  try {
    const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];

    return resources
      .filter((resource) => !type || resource.initiatorType === type)
      .map((resource) => ({
        name: resource.name,
        duration: resource.duration,
      }))
      .sort((a, b) => b.duration - a.duration);
  } catch (error) {
    console.error('Failed to get resource metrics:', error);
    return [];
  }
}

// Type augmentation for gtag
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

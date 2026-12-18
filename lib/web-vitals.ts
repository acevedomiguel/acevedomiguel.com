import posthog from 'posthog-js';
import { onCLS, onINP, onFCP, onLCP, onTTFB, type Metric } from 'web-vitals';

const posthogConfigured = Boolean(
  process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN &&
    process.env.NEXT_PUBLIC_POSTHOG_HOST
);

/**
 * Reports web vitals metrics to the console (development), PostHog (when configured),
 * and sessionStorage for debugging.
 * Tracks Core Web Vitals: LCP, INP, CLS, FCP, TTFB
 */
function reportWebVitals(metric: Metric) {
  // In development, log to console
  if (process.env.NODE_ENV === 'development') {
    console.log(`[Web Vitals] ${metric.name}:`, {
      value: metric.value,
      rating: metric.rating,
      delta: metric.delta,
    });
  }

  // Forward to PostHog when configured
  if (posthogConfigured) {
    try {
      posthog.capture('web_vital', {
        name: metric.name,
        value: metric.value,
        rating: metric.rating,
        delta: metric.delta,
        id: metric.id,
      });
    } catch {
      // Analytics errors should never impact page behavior
    }
  }

  // Store in sessionStorage for debugging
  if (typeof window !== 'undefined') {
    const vitals = JSON.parse(sessionStorage.getItem('webVitals') || '{}');
    vitals[metric.name] = {
      value: metric.value,
      rating: metric.rating,
      delta: metric.delta,
      timestamp: Date.now(),
    };
    sessionStorage.setItem('webVitals', JSON.stringify(vitals));
  }
}

/**
 * Initialize web vitals tracking
 * Call this once in your app initialization
 */
export function initWebVitals() {
  onCLS(reportWebVitals);
  onINP(reportWebVitals);
  onFCP(reportWebVitals);
  onLCP(reportWebVitals);
  onTTFB(reportWebVitals);
}

/**
 * Get current web vitals from sessionStorage
 * Useful for debugging or displaying metrics
 */
export function getWebVitals() {
  if (typeof window === 'undefined') return null;
  return JSON.parse(sessionStorage.getItem('webVitals') || '{}');
}

export default reportWebVitals;

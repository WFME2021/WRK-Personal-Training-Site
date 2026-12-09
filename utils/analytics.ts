// Global type definitions for Google Analytics (gtag.js)
declare global {
  interface Window {
    gtag?: (
      command: 'event' | 'config' | 'set' | 'js',
      action: string | Date,
      params?: Record<string, any>
    ) => void;
    dataLayer?: any[];
  }
}

const DEFAULT_GA_MEASUREMENT_ID = 'G-DZTYE2RKEL';
let isAnalyticsInitialized = false;
let lastTrackedPath: string | null = null;

/**
 * Resolves GA4 Measurement ID from Vite env var with direct fallback to G-DZTYE2RKEL.
 */
export function getGaMeasurementId(): string {
  try {
    const envId = (import.meta as any)?.env?.VITE_GA_MEASUREMENT_ID;
    if (typeof envId === 'string' && envId.trim().length > 0) {
      return envId.trim();
    }
  } catch {
    // Ignore env read errors outside Vite bundles
  }
  return DEFAULT_GA_MEASUREMENT_ID;
}

/**
 * Resolves the safe current pathname for conversion event attribution.
 */
export function getSourcePage(): string {
  if (typeof window === 'undefined') {
    return '/';
  }
  return window.location.pathname || '/';
}

/**
 * Ensures GA4 gtag is initialised safely and handles custom VITE_GA_MEASUREMENT_ID values
 * while failing silently if scripts are blocked by ad blockers or privacy tools.
 */
export function initAnalytics(): void {
  if (typeof window === 'undefined' || isAnalyticsInitialized) {
    return;
  }

  isAnalyticsInitialized = true;
  const measurementId = getGaMeasurementId();

  try {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function gtagFallback() {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer?.push(arguments);
      };
    }

    // Load gtag.js dynamically only if an override ID differs from the index.html script tag
    if (measurementId !== DEFAULT_GA_MEASUREMENT_ID && typeof document !== 'undefined') {
      const existingScript = document.querySelector(
        `script[src*="googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}"]`
      );
      if (!existingScript) {
        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
        script.onerror = () => {
          // Fail silently when blocked by ad blockers or network restrictions
        };
        document.head?.appendChild(script);
      }

      window.gtag('js', new Date());
      window.gtag('config', measurementId, { send_page_view: false });
    }
  } catch (error) {
    console.debug('[Analytics] Initialization skipped safely:', error);
  }
}

/**
 * Tracks a single SPA page_view safely without double-counting the initial load
 * or StrictMode remounts.
 */
export function trackPageView(pagePath?: string): void {
  if (typeof window === 'undefined') {
    return;
  }

  const resolvedPath =
    pagePath || `${window.location.pathname || '/'}${window.location.search || ''}`;

  if (lastTrackedPath === resolvedPath) {
    return;
  }
  lastTrackedPath = resolvedPath;

  const measurementId = getGaMeasurementId();

  try {
    initAnalytics();
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: resolvedPath,
        page_location: window.location.href,
        page_title: typeof document !== 'undefined' ? document.title : undefined,
        send_to: measurementId,
      });
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: 'page_view',
        page_path: resolvedPath,
        page_location: window.location.href,
        page_title: typeof document !== 'undefined' ? document.title : undefined,
      });
    }
  } catch (error) {
    console.debug(`[Analytics] Could not dispatch page_view "${resolvedPath}":`, error);
  }
}

/**
 * Type-Safe Analytics Helper Utility for Google Analytics 4 (GA4).
 * Safely guards against SSR environments, blocked scripts, and ad blockers.
 */
export function trackEvent(eventName: string, params?: Record<string, any>): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...params,
      });
    }
  } catch (error) {
    console.debug(`[Analytics] Could not dispatch event "${eventName}":`, error);
  }
}

export function trackAssessmentCtaClick(sourcePage?: string): void {
  trackEvent('assessment_cta_clicked', {
    source_page: sourcePage ?? getSourcePage(),
  });
}

export function trackAssessmentSubmitted(params?: Record<string, any>): void {
  trackEvent('assessment_submitted', params);
}

export function trackGlp1ToolkitClick(sourcePage?: string): void {
  trackEvent('glp1_toolkit_clicked', {
    source_page: sourcePage ?? getSourcePage(),
  });
}

export function trackDiyProgrammeClick(programmeName: string): void {
  trackEvent('diy_programme_clicked', {
    programme_name: programmeName,
  });
}

export function trackCorporateEnquiryClick(params?: Record<string, any>): void {
  trackEvent('corporate_enquiry_clicked', params);
}

export function trackReferrerResourceClick(resourceType: 'a4_handout' | 'dle_cards'): void {
  trackEvent('referrer_resource_clicked', {
    resource_type: resourceType,
  });
}

export function trackWrkAppClick(params?: Record<string, any>): void {
  trackEvent('wrk_app_clicked', {
    source_page: getSourcePage(),
    ...params,
  });
}

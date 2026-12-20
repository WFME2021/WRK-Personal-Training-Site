// Centralised campaign & product hub feature flags and checkout links.
// Flip booleans to false to cleanly hide seasonal intakes or the self-guided catalog.

export const ENABLE_SUMMER_MOMENTUM = false;
export const STRIPE_SUMMER_MOMENTUM_URL = 'https://wrkpersonaltraining.mypthub.net/p/242126';

export const ENABLE_SELF_GUIDED_PLANS = true;

// Production release flag for WRK30.
// When true, WRK30 banner, homepage card, and /wrk30 route are active in both dev and production builds.
// When false, production builds strictly hide WRK30 and require local dev preview.
export const WRK30_PUBLIC_RELEASE = true;
export const ENABLE_WRK30_PREVIEW = WRK30_PUBLIC_RELEASE;

declare const __WRK30_IS_PROD_BUILD__: boolean | undefined;

declare global {
  interface ImportMetaEnv {
    readonly VITE_WRK30_PREVIEW?: string;
    readonly VITE_WRK30_ONBOARDING_URL?: string;
    readonly VITE_WRK30_WALKTHROUGH_VIDEO_URL?: string;
  }
}

export const WRK30_ONBOARDING_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_WRK30_ONBOARDING_URL) ||
  (typeof process !== 'undefined' && process.env?.WRK30_ONBOARDING_URL) ||
  'https://wrkpersonaltraining.mypthub.net/p/243877';

export const WRK30_WALKTHROUGH_VIDEO_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_WRK30_WALKTHROUGH_VIDEO_URL) ||
  (typeof process !== 'undefined' && process.env?.WRK30_WALKTHROUGH_VIDEO_URL) ||
  '';

const isNonProductionRuntime = (() => {
  if (typeof __WRK30_IS_PROD_BUILD__ !== 'undefined' && __WRK30_IS_PROD_BUILD__ === true) {
    return false;
  }
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    return import.meta.env.DEV === true && import.meta.env.PROD !== true;
  }
  if (typeof process !== 'undefined' && process.env) {
    return (
      process.env.NODE_ENV !== 'production' &&
      process.env.WRK30_DISABLE_PREVIEW !== 'true'
    );
  }
  return false;
})();

const isLocalEnvPreviewRequested = (() => {
  if (typeof __WRK30_IS_PROD_BUILD__ !== 'undefined' && __WRK30_IS_PROD_BUILD__ === true) {
    return false;
  }
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    return import.meta.env.VITE_WRK30_PREVIEW === 'true';
  }
  if (typeof process !== 'undefined' && process.env) {
    return process.env.VITE_WRK30_PREVIEW === 'true';
  }
  return false;
})();

export const IS_WRK30_PREVIEW_ACTIVE =
  WRK30_PUBLIC_RELEASE || (isNonProductionRuntime && isLocalEnvPreviewRequested);

export const MAILERLITE_STARTER_FORM_URL = '#mailerlite-starter-form-placeholder';
export const MYPTHUB_FREE_STARTER_URL = '#mypthub-free-starter-placeholder';

export const isCheckoutUrlConfigured = (url?: string): boolean => {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed.startsWith('#')) return false;
  if (trimmed.includes('YOUR_SUMMER_MOMENTUM_LINK') || trimmed.includes('placeholder')) {
    return false;
  }
  return trimmed.startsWith('https://') || trimmed.startsWith('http://');
};

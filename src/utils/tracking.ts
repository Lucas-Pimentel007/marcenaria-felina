/**
 * Centralized tracking & campaign parameter attribution module.
 * Configured without a hardcoded Pixel ID; set VITE_META_PIXEL_ID when ready.
 * Forwards ALL window.location.search parameters to every checkout link,
 * form, iframe, and redirect while preserving existing destination parameters.
 */

export const CHECKOUT_URLS = {
  basic: 'https://app.zuptos.com.br/checkout/4f178557ee147046',
  upgrade: 'https://app.zuptos.com.br/checkout/2577be4832abfd37',
  complete: 'https://app.zuptos.com.br/checkout/a103f98caebf9aa6',
} as const;

export type PlanKey = keyof typeof CHECKOUT_URLS;

const STORAGE_KEY = 'mf_campaign_params_v1';

interface FbqFunction {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  push?: (...args: unknown[]) => void;
  loaded?: boolean;
  version?: string;
}

declare global {
  interface Window {
    fbq?: FbqFunction;
    _fbq?: FbqFunction;
  }
}

const META_PIXEL_ID = (import.meta.env.VITE_META_PIXEL_ID as string | undefined)?.trim() || '';

let pixelInitialized = false;
let pageViewFired = false;
let viewContentFired = false;
let lastCheckoutEventAt = 0;

function generateEventId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function captureCampaignParams(): Record<string, string> {
  if (typeof window === 'undefined') return {};

  const collected: Record<string, string> = {};

  try {
    const saved = window.sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Record<string, string>;
      for (const [key, value] of Object.entries(parsed)) {
        if (typeof value === 'string' && value) {
          collected[key] = value;
        }
      }
    }
  } catch {
    // Ignore restricted sessionStorage in privacy browsers
  }

  const searchParams = new URLSearchParams(window.location.search);
  let hasNew = false;

  searchParams.forEach((value, key) => {
    if (value !== '') {
      collected[key] = value;
      hasNew = true;
    }
  });

  if (hasNew) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(collected));
    } catch {
      // Ignore storage quota / privacy errors
    }
  }

  return collected;
}

/**
 * Appends ALL query params from window.location.search (and session-persisted params)
 * onto targetUrl while preserving any parameters already present on targetUrl.
 */
export function appendCurrentParams(targetUrl: string): string {
  if (typeof window === 'undefined') return targetUrl;
  if (!targetUrl || targetUrl.startsWith('#') || targetUrl.startsWith('javascript:')) {
    return targetUrl;
  }

  const params = captureCampaignParams();
  const entries = Object.entries(params);
  if (entries.length === 0) return targetUrl;

  try {
    const url = new URL(targetUrl, window.location.origin);
    for (const [key, value] of entries) {
      if (!url.searchParams.has(key)) {
        url.searchParams.set(key, value);
      }
    }
    return url.toString();
  } catch {
    return targetUrl;
  }
}

export function buildCheckoutUrl(plan: PlanKey): string {
  return appendCurrentParams(CHECKOUT_URLS[plan]);
}

function isCheckoutHref(href: string | null): boolean {
  if (!href) return false;
  return href.includes('app.zuptos.com.br') || href.includes('/checkout');
}

/**
 * Synchronizes all checkout <a>, <form>, and <iframe> targets in the DOM
 * so external scripts (e.g. LowTrack pixel.js) and native browser navigation
 * always read the full URL with window.location.search parameters preserved.
 */
export function syncAllCheckoutTargets(): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const params = captureCampaignParams();
  const entries = Object.entries(params);
  if (entries.length === 0) return;

  const anchors = document.querySelectorAll<HTMLAnchorElement>('a[href]');
  anchors.forEach((anchor) => {
    const rawHref = anchor.getAttribute('href');
    if (isCheckoutHref(rawHref) && rawHref) {
      const updated = appendCurrentParams(rawHref);
      if (updated !== rawHref) {
        anchor.setAttribute('href', updated);
      }
    }
  });

  const forms = document.querySelectorAll<HTMLFormElement>('form[action]');
  forms.forEach((form) => {
    const action = form.getAttribute('action');
    if (isCheckoutHref(action) && action) {
      const updated = appendCurrentParams(action);
      if (updated !== action) {
        form.setAttribute('action', updated);
      }
    }
    for (const [key, value] of entries) {
      if (!form.querySelector(`input[name="${CSS.escape(key)}"]`)) {
        const hidden = document.createElement('input');
        hidden.type = 'hidden';
        hidden.name = key;
        hidden.value = value;
        form.appendChild(hidden);
      }
    }
  });

  const iframes = document.querySelectorAll<HTMLIFrameElement>('iframe[src]');
  iframes.forEach((iframe) => {
    const src = iframe.getAttribute('src');
    if (isCheckoutHref(src) && src) {
      const updated = appendCurrentParams(src);
      if (updated !== src) {
        iframe.setAttribute('src', updated);
      }
    }
  });
}

function hasTrackingConsent(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as { __MF_CONSENT_DENIED__?: boolean };
  return w.__MF_CONSENT_DENIED__ !== true;
}

function loadMetaPixelScript(): void {
  if (!META_PIXEL_ID || pixelInitialized || !hasTrackingConsent()) return;
  if (typeof document === 'undefined') return;

  pixelInitialized = true;

  if (!window.fbq) {
    const fbqImpl: FbqFunction = function (...args: unknown[]) {
      if (fbqImpl.callMethod) {
        fbqImpl.callMethod(...args);
      } else {
        fbqImpl.queue?.push(args);
      }
    };
    fbqImpl.push = fbqImpl;
    fbqImpl.loaded = true;
    fbqImpl.version = '2.0';
    fbqImpl.queue = [];
    window.fbq = fbqImpl;
    if (!window._fbq) window._fbq = fbqImpl;
  }

  if (!document.getElementById('meta-pixel-script')) {
    const script = document.createElement('script');
    script.id = 'meta-pixel-script';
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
  }

  window.fbq('init', META_PIXEL_ID);
}

export function initTrackingDeferred(): () => void {
  captureCampaignParams();

  if (typeof window === 'undefined' || typeof document === 'undefined') return () => {};

  // Keep dynamic nodes (e.g. lazy UpgradeModal) synced immediately before native click/LowTrack pixel.js
  const handleBeforeClick = (event: Event) => {
    const target = event.target as HTMLElement | null;
    const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (anchor) {
      const rawHref = anchor.getAttribute('href');
      if (isCheckoutHref(rawHref) && rawHref) {
        const updated = appendCurrentParams(rawHref);
        if (updated !== rawHref) {
          anchor.setAttribute('href', updated);
        }
      }
    }
  };

  document.addEventListener('pointerdown', handleBeforeClick, { capture: true, passive: true });
  document.addEventListener('click', handleBeforeClick, { capture: true, passive: true });

  const run = () => {
    syncAllCheckoutTargets();

    if (!META_PIXEL_ID || !hasTrackingConsent()) return;
    loadMetaPixelScript();

    if (!pageViewFired && window.fbq) {
      pageViewFired = true;
      window.fbq('track', 'PageView', {}, { eventID: generateEventId('pv') });
    }

    if (!viewContentFired && window.fbq) {
      viewContentFired = true;
      window.fbq(
        'track',
        'ViewContent',
        {
          content_name: '50 Projetos Visuais de Marcenaria Felina',
          content_category: 'Infoproduto Marcenaria',
          currency: 'BRL',
          value: 27.9,
        },
        { eventID: generateEventId('vc') },
      );
    }
  };

  let cancelIdle: () => void;
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(run, { timeout: 2500 });
    cancelIdle = () => window.cancelIdleCallback(id);
  } else {
    const timer = globalThis.setTimeout(run, 1200);
    cancelIdle = () => globalThis.clearTimeout(timer);
  }

  return () => {
    cancelIdle();
    document.removeEventListener('pointerdown', handleBeforeClick, { capture: true });
    document.removeEventListener('click', handleBeforeClick, { capture: true });
  };
}

const PLAN_VALUES: Record<PlanKey, { value: number; name: string }> = {
  basic: { value: 17.9, name: 'Plano Básico - 50 Projetos Visuais' },
  upgrade: { value: 22.9, name: 'Plano Completo Upgrade - 50 Projetos + 6 Bônus' },
  complete: { value: 27.9, name: 'Plano Completo - 50 Projetos + 6 Bônus' },
};

export function trackInitiateCheckout(plan: PlanKey): void {
  if (!META_PIXEL_ID || !hasTrackingConsent() || !window.fbq) return;

  const now = Date.now();
  if (now - lastCheckoutEventAt < 1500) return;
  lastCheckoutEventAt = now;

  const details = PLAN_VALUES[plan];
  window.fbq(
    'track',
    'InitiateCheckout',
    {
      content_name: details.name,
      currency: 'BRL',
      value: details.value,
      num_items: 1,
    },
    { eventID: generateEventId(`ic_${plan}`) },
  );
}

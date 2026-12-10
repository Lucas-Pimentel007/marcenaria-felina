/**
 * Campaign parameter attribution & LowTrack InitiateCheckout safety module.
 * - Forwards ALL window.location.search parameters to every checkout link,
 *   form, and iframe while preserving existing destination parameters.
 * - Keeps checkout links as genuine native external <a href> tags.
 * - Guarantees LowTrack IC fires even if the user clicks checkout before
 *   the deferred pixel.js finishes loading or inside fast mobile WebViews.
 */

export const CHECKOUT_URLS = {
  basic: 'https://app.zuptos.com.br/checkout/4f178557ee147046',
  upgrade: 'https://app.zuptos.com.br/checkout/2577be4832abfd37',
  complete: 'https://app.zuptos.com.br/checkout/a103f98caebf9aa6',
} as const;

export type PlanKey = keyof typeof CHECKOUT_URLS;

const STORAGE_KEY = 'mf_campaign_params_v1';
const LOWTRACK_PIXEL_ID = 'lt_px_d88d4b42f1b0';

declare global {
  interface Window {
    pixelId?: string;
    __ensureLowTrackPixel?: () => void;
    LowTrack?: {
      getClickId?: () => string;
      getUtms?: () => Record<string, string>;
      getFbp?: () => string;
      getFbc?: () => string;
      trackIC?: () => void;
      getPixelIds?: () => string[];
    };
  }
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

export function ensureTrackingPixelLoaded(): void {
  if (typeof window === 'undefined') return;
  window.__ensureLowTrackPixel?.();
}

function readCookie(name: string): string | null {
  try {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const match = document.cookie.match(new RegExp(`(?:^| )${escaped}=([^;]+)`));
    return match ? decodeURIComponent(match[1]) : null;
  } catch {
    return null;
  }
}

function writeCookie(name: string, value: string, days: number): void {
  try {
    const d = new Date();
    d.setTime(d.getTime() + days * 86400000);
    document.cookie = `${name}=${encodeURIComponent(value)};expires=${d.toUTCString()};path=/;SameSite=Lax`;
  } catch {
    // Ignore cookie errors in restricted contexts
  }
}

function getOrCreateFbp(): string {
  const existing = readCookie('_fbp');
  if (existing) return existing;
  const created = `fb.1.${Date.now()}.${Math.floor(Math.random() * 2147483647)}`;
  writeCookie('_fbp', created, 90);
  return created;
}

function getOrCreateFbc(fbclid: string): string {
  const existing = readCookie('_fbc');
  if (existing) return existing;
  if (!fbclid) return '';
  const created = `fb.1.${Date.now()}.${fbclid}`;
  writeCookie('_fbc', created, 90);
  return created;
}

let lastFallbackIcAt = 0;

/**
 * Safeguard invoked in React bubble phase on checkout <a> clicks.
 * - If pixel.js capture listener already fired IC, LowTrack.trackIC() is
 *   automatically throttled (700ms guard) with zero duplication.
 * - If pixel.js had not loaded yet, dispatches /api/click (if needed) + /api/ic
 *   with keepalive:true using the exact same LowTrack payload format.
 */
export function handleCheckoutClick(): void {
  if (typeof window === 'undefined') return;

  ensureTrackingPixelLoaded();

  if (window.LowTrack && typeof window.LowTrack.trackIC === 'function') {
    window.LowTrack.trackIC();
    return;
  }

  const now = Date.now();
  if (now - lastFallbackIcAt < 700) return;
  lastFallbackIcAt = now;

  const params = captureCampaignParams();
  let clickId = readCookie('_lt_click_id');
  const isNewClick = !clickId;

  if (!clickId) {
    clickId = `lt_${now}_${Math.random().toString(36).slice(2, 11)}`;
    writeCookie('_lt_click_id', clickId, 30);
  }

  const utms = {
    utm_source: params.utm_source || '',
    utm_medium: params.utm_medium || '',
    utm_campaign: params.utm_campaign || '',
    utm_content: params.utm_content || '',
    utm_term: params.utm_term || '',
    fbclid: params.fbclid || '',
  };

  if (!readCookie('_lt_utms')) {
    writeCookie('_lt_utms', JSON.stringify(utms), 30);
  }

  const fbp = getOrCreateFbp();
  const fbc = getOrCreateFbc(utms.fbclid);

  const icPayload = {
    pixel_id: LOWTRACK_PIXEL_ID,
    click_id: clickId,
    page: window.location.href,
    referrer: document.referrer || '',
    fbp,
    fbc,
    utm_source: utms.utm_source,
    utm_medium: utms.utm_medium,
    utm_campaign: utms.utm_campaign,
    utm_content: utms.utm_content,
    utm_term: utms.utm_term,
  };

  const sendJson = (endpoint: string, body: Record<string, string>) =>
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      keepalive: true,
      credentials: 'omit',
      mode: 'cors',
    }).catch(() => {});

  if (isNewClick) {
    void sendJson('https://lowtrack.com.br/api/click', {
      ...icPayload,
      fbclid: utms.fbclid,
    }).then(() => sendJson('https://lowtrack.com.br/api/ic', icPayload));
  } else {
    void sendJson('https://lowtrack.com.br/api/ic', icPayload);
  }
}

export function initTrackingDeferred(): () => void {
  captureCampaignParams();

  if (typeof window === 'undefined' || typeof document === 'undefined') return () => {};

  const run = () => {
    syncAllCheckoutTargets();
  };

  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(run, { timeout: 1500 });
    return () => window.cancelIdleCallback(id);
  }

  const timer = globalThis.setTimeout(run, 400);
  return () => globalThis.clearTimeout(timer);
}

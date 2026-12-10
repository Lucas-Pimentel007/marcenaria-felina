/**
 * Campaign parameter attribution module.
 * Forwards ALL window.location.search parameters to every checkout link,
 * form, and iframe while preserving existing destination parameters.
 * Pixel tracking is handled exclusively by the LowTrack script in index.html.
 */

export const CHECKOUT_URLS = {
  basic: 'https://app.zuptos.com.br/checkout/4f178557ee147046',
  upgrade: 'https://app.zuptos.com.br/checkout/2577be4832abfd37',
  complete: 'https://app.zuptos.com.br/checkout/a103f98caebf9aa6',
} as const;

export type PlanKey = keyof typeof CHECKOUT_URLS;

export const PLAN_PRICING: Record<PlanKey, { value: number; currency: 'BRL' }> = {
  basic: { value: 17.9, currency: 'BRL' },
  upgrade: { value: 22.9, currency: 'BRL' },
  complete: { value: 27.9, currency: 'BRL' },
};

const STORAGE_KEY = 'mf_campaign_params_v1';
const LOWTRACK_PIXEL_ID = 'lt_px_d88d4b42f1b0';
const LOWTRACK_IC_ENDPOINT = 'https://lowtrack.com.br/api/ic';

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

function getCookie(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined;
  try {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const match = document.cookie.match(new RegExp(`(?:^| )${escaped}=([^;]+)`));
    return match ? decodeURIComponent(match[1]) : undefined;
  } catch {
    return undefined;
  }
}

export function handleCheckoutClick(plan: PlanKey): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const campaignParams = captureCampaignParams();
  const clickId = getCookie('_lt_click_id');
  const fbp = getCookie('_fbp');
  const fbc = getCookie('_fbc');
  const pricing = PLAN_PRICING[plan];

  const payload: Record<string, string | number> = {
    event: 'InitiateCheckout',
    pixel_id: LOWTRACK_PIXEL_ID,
    plan,
    value: pricing.value,
    currency: pricing.currency,
    page: window.location.href,
    referrer: document.referrer || '',
    ...campaignParams,
  };

  if (clickId) payload.click_id = clickId;
  if (fbp) payload.fbp = fbp;
  if (fbc) payload.fbc = fbc;

  const body = JSON.stringify(payload);
  let sent = false;

  if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
    try {
      const blob = new Blob([body], { type: 'application/json' });
      sent = navigator.sendBeacon(LOWTRACK_IC_ENDPOINT, blob);
    } catch {
      sent = false;
    }
  }

  if (!sent && typeof fetch === 'function') {
    void fetch(LOWTRACK_IC_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
      credentials: 'omit',
      mode: 'cors',
    }).catch(() => {
      // Ignore network errors during immediate navigation
    });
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

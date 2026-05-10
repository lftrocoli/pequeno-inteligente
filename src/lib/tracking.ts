// TikTok Pixel + UTMify tracking helpers (SPA-safe, idempotent)

const UTM_KEYS = [
  "utm_source",
  "utm_campaign",
  "utm_medium",
  "utm_content",
  "utm_term",
  "ttclid",
] as const;

const STORAGE_KEY = "pi_tracking_params";

declare global {
  interface Window {
    ttq?: {
      track: (event: string, params?: Record<string, unknown>) => void;
      page?: () => void;
    };
    tikTokPixelId?: string;
    __piFiredEvents?: Set<string>;
  }
}

export function captureAndPersistParams() {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    const stored = getStoredParams();
    let changed = false;
    for (const k of UTM_KEYS) {
      const v = url.searchParams.get(k);
      if (v) {
        stored[k] = v;
        changed = true;
      }
    }
    if (changed) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    }
  } catch {
    /* noop */
  }
}

export function getStoredParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export function appendParamsToUrl(url: string): string {
  try {
    const u = new URL(url);
    const params = getStoredParams();
    for (const k of UTM_KEYS) {
      if (params[k] && !u.searchParams.has(k)) {
        u.searchParams.set(k, params[k]);
      }
    }
    return u.toString();
  } catch {
    return url;
  }
}

function fireOnce(key: string, fn: () => void) {
  if (typeof window === "undefined") return;
  window.__piFiredEvents = window.__piFiredEvents || new Set<string>();
  if (window.__piFiredEvents.has(key)) return;
  window.__piFiredEvents.add(key);
  fn();
}

function whenTtqReady(cb: (ttq: NonNullable<Window["ttq"]>) => void, tries = 30) {
  if (typeof window === "undefined") return;
  if (window.ttq && typeof window.ttq.track === "function") {
    cb(window.ttq);
    return;
  }
  if (tries <= 0) return;
  setTimeout(() => whenTtqReady(cb, tries - 1), 300);
}

export function trackViewContent(params?: Record<string, unknown>) {
  fireOnce("ViewContent:" + (typeof window !== "undefined" ? window.location.pathname : ""), () => {
    whenTtqReady((ttq) => ttq.track("ViewContent", params));
  });
}

export function trackInitiateCheckout(params?: Record<string, unknown>) {
  // Allow re-firing on each click — but de-dupe rapid double clicks
  if (typeof window === "undefined") return;
  const now = Date.now();
  const last = (window as unknown as { __piLastIC?: number }).__piLastIC || 0;
  if (now - last < 1500) return;
  (window as unknown as { __piLastIC?: number }).__piLastIC = now;
  whenTtqReady((ttq) => ttq.track("InitiateCheckout", params));
}

export function trackPurchase(params?: Record<string, unknown>) {
  fireOnce("Purchase", () => {
    whenTtqReady((ttq) => ttq.track("Purchase", params));
  });
}

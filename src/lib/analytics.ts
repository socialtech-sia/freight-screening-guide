// Ported from the live site (src/config/analytics.ts, TrackingScripts.tsx, signup-url.ts).
// Meta Pixel exists on `window` only after marketing consent, so `typeof window.fbq === "function"`
// IS the consent check. Never pass personal data (email, name, phone) in props.
import { DEFAULT_LOCALE, LOCALES } from "@/content/site";

export const FB_PIXEL_ID = "1057512753286743";
const FB_SCRIPT_ID = "cs-fb-loader";

declare global {
  interface Window {
    fbq?: any;
    _fbq?: unknown;
    umami?: { track: (event: string, data?: Record<string, unknown>) => void };
  }
}

type TrackProps = Record<string, string | number | boolean | null | undefined>;
const STANDARD = new Set([
  "AddPaymentInfo", "AddToCart", "AddToWishlist", "CompleteRegistration", "Contact", "CustomizeProduct", "Donate",
  "FindLocation", "InitiateCheckout", "Lead", "PageView", "Purchase", "Schedule", "Search", "StartTrial",
  "SubmitApplication", "Subscribe", "ViewContent",
]);

function clean(props?: TrackProps): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(props ?? {})) if (v !== undefined && v !== null) out[k] = v;
  return out;
}

/** Sends to Meta (if consented & loaded) and to Umami (cookieless, if configured). Never throws. */
export function track(event: string, props?: TrackProps): void {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.fbq === "function") window.fbq(STANDARD.has(event) ? "track" : "trackCustom", event, clean(props));
  } catch { /* analytics must never break the page */ }
  try { window.umami?.track(event, clean(props)); } catch { /* idem */ }
}

export function loadFbPixel(): void {
  if (document.getElementById(FB_SCRIPT_ID)) return;
  (function (f: any, b: Document, e: string, v: string) {
    if (f.fbq) return;
    const n: any = (f.fbq = function () {
      // eslint-disable-next-line prefer-rest-params
      n.callMethod ? n.callMethod.apply(n, arguments as unknown as unknown[]) : n.queue.push(arguments);
    });
    if (!f._fbq) f._fbq = n;
    n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
    const t = b.createElement(e) as HTMLScriptElement;
    t.async = true; t.id = FB_SCRIPT_ID; t.src = v;
    const s = b.getElementsByTagName(e)[0];
    s?.parentNode?.insertBefore(t, s);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  window.fbq("init", FB_PIXEL_ID);
  window.fbq("track", "PageView");
}

export function clearCookies(names: RegExp): void {
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = new Set([host, ...(parts.length >= 2 ? ["." + parts.slice(-2).join(".")] : [])]);
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0]?.trim();
    if (!name || !names.test(name)) continue;
    for (const d of domains) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${d}`;
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  }
}

// ── Attribution forwarding to app signup (first-touch, sessionStorage) ────────
export const ATTRIBUTION_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "msclkid"] as const;
const ATTRIBUTION_STORAGE_KEY = "cs_attribution";

export function buildSignupUrl(base: string, { planCode, locale, search }: { planCode?: string; locale?: string; search?: string } = {}): string {
  let url: URL;
  try { url = new URL(base); } catch { return base; }
  if (search) {
    const incoming = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
    for (const k of ATTRIBUTION_KEYS) { const v = incoming.get(k); if (v && !url.searchParams.has(k)) url.searchParams.set(k, v); }
  }
  if (planCode && !url.searchParams.has("plan")) url.searchParams.set("plan", planCode);
  if (locale && locale !== DEFAULT_LOCALE && (LOCALES as readonly string[]).includes(locale) && !url.searchParams.has("lang")) url.searchParams.set("lang", locale);
  return url.toString();
}

export function captureAttribution(search: string): Record<string, string> | null {
  const incoming = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const current: Record<string, string> = {};
  for (const k of ATTRIBUTION_KEYS) { const v = incoming.get(k); if (v) current[k] = v; }
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      const out: Record<string, string> = {};
      for (const k of ATTRIBUTION_KEYS) if (typeof parsed[k] === "string" && parsed[k]) out[k] = parsed[k] as string;
      if (Object.keys(out).length) return out;
    }
  } catch { /* ignore */ }
  if (!Object.keys(current).length) return null;
  try { window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(current)); } catch { /* private mode */ }
  return current;
}

/** Signup URL enriched with attribution, plan and lang — computed client-side only. */
export function resolvedSignupUrl(base: string, locale: string, planCode?: string): string {
  const search = window.location.search;
  const merged = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  for (const [k, v] of Object.entries(captureAttribution(search) ?? {})) if (!merged.get(k)) merged.set(k, v);
  return buildSignupUrl(base, { ...(planCode ? { planCode } : {}), locale, search: merged.toString() });
}

/** Explicit language choice (written by the language switcher / suggestion banner). */
export const LOCALE_STORAGE_KEY = "cargoscreen.locale";
export function storeLocaleChoice(l: string): void {
  try { window.localStorage.setItem(LOCALE_STORAGE_KEY, l); } catch { /* ignore */ }
}

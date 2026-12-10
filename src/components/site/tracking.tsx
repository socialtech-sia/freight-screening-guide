import { useEffect, useRef } from "react";
import { SITE } from "@/content/site";
import { clearCookies, loadFbPixel, resolvedSignupUrl, track } from "@/lib/analytics";
import { useLocale } from "@/lib/i18n";
import { useCookieConsent } from "./cookie-consent";

/** Meta Pixel, loaded only after the visitor accepts the marketing cookie category (as on live). */
export function TrackingScripts(): null {
  const { ready, choices } = useCookieConsent();
  const loaded = useRef(false);
  useEffect(() => {
    if (!ready) return;
    if (choices.marketing && !loaded.current) { loadFbPixel(); loaded.current = true; }
    else if (!choices.marketing) clearCookies(/^_fb[pc]$/);
  }, [ready, choices.marketing]);
  return null;
}

/**
 * Delegated listener on every link to the signup app: fires `SignupClick` and forwards
 * first-touch attribution (utm_*, gclid, fbclid…) plus plan/lang, like the live site.
 */
export function SignupClickTracker(): null {
  const locale = useLocale();
  useEffect(() => {
    const onClick = (e: MouseEvent): void => {
      try {
        const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
        const href = a?.getAttribute("href") ?? "";
        if (!a || !href.startsWith(SITE.signupUrl)) return;
        let plan: string | undefined;
        try { plan = new URL(href).searchParams.get("plan") ?? undefined; } catch { plan = undefined; }
        track("SignupClick", { plan, locale });
        a.href = resolvedSignupUrl(href, locale, plan);
      } catch { /* never interfere with navigation */ }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [locale]);
  return null;
}
